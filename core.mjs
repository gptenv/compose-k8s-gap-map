const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,63)||'service';
export function mapComposeGaps(input) {
 const model=input.compose_model;if(!model||typeof model.services!=='object'||Array.isArray(model.services)) throw new Error('compose_model.services must come from docker compose config --format json');
 const resources=[],gaps=[];
 for(const [serviceName,c] of Object.entries(model.services)){
  const name=slug(`${input.name_prefix||''}${serviceName}`),image=c.image||(c.build?null:undefined),ports=Array.isArray(c.ports)?c.ports.map(p=>typeof p==='number'?p:Number(p.target)).filter(Number.isFinite):[],volumes=Array.isArray(c.volumes)?c.volumes:[];
  if(!image)gaps.push({service:serviceName,severity:'blocking',issue:'No immutable image reference is available; build and pin an image before deployment.'});
  const binds=volumes.filter(v=>typeof v==='object'&&v.type==='bind');if(binds.length)gaps.push({service:serviceName,severity:'review',issue:'Host bind mounts need a Kubernetes storage or config migration decision.',count:binds.length});
  if(c.privileged||(Array.isArray(c.cap_add)&&c.cap_add.length))gaps.push({service:serviceName,severity:'security',issue:'Privileged mode or added Linux capabilities require explicit cluster policy review.'});
  if(c.network_mode==='host')gaps.push({service:serviceName,severity:'blocking',issue:'Host networking has no direct safe Deployment equivalent; redesign networking before cutover.'});
  const replicas=Number(c.deploy?.replicas??1);
  resources.push({deployment:{apiVersion:'apps/v1',kind:'Deployment',metadata:{name},spec:{replicas:Number.isInteger(replicas)&&replicas>0?replicas:1,selector:{matchLabels:{app:name}},template:{metadata:{labels:{app:name}},spec:{containers:[{name,...(image?{image}:{}),...(ports.length?{ports:[...new Set(ports)].map(containerPort=>({containerPort}))}:{}),...(Array.isArray(c.command)?{command:c.command}:{})}]}}}},service:ports.length?{apiVersion:'v1',kind:'Service',metadata:{name},spec:{selector:{app:name},ports:[...new Set(ports)].map(port=>({port,targetPort:port}))}}:null,depends_on:Object.keys(c.depends_on||{}),notes:{compose_healthcheck_present:Boolean(c.healthcheck),restart_policy:c.restart||'default',volume_count:volumes.length}});
 }
 const deps=Object.values(model.services).reduce((n,s)=>n+Object.keys(s.depends_on||{}).length,0);if(deps)gaps.push({severity:'review',issue:'Compose depends_on ordering is not a readiness guarantee in Kubernetes; add probes and application retries.',count:deps});
 return {source:'docker compose config --format json',service_count:resources.length,resource_sketches:resources,migration_gaps:gaps,limitations:['Migration sketch only; it does not deploy a cluster.','Secrets, storage classes, ingress, resource limits, policies, and cluster settings require review.']};
}
