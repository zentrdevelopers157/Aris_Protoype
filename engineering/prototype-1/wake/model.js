// Inputs are unmeasured battery-side assumptions. Event joules ABOVE quiet baseline.
function arisDay({quiet=25,active=120,extra=0,joules=1.5,load=657.5,retention=80,wakes=120}={}){
 const args=[quiet,active,extra,joules,load,retention,wakes]
 if(!args.every(x=>Number.isFinite(x)&&x>=0)||active>960||retention>100)throw RangeError("Check inputs")
 const available=800*3.85*.8*retention/100,limit=.9*available
 const asleep=16-active/60,work=load*active/60,idle=quiet*asleep,events=(wakes+extra)*joules/3.6
 const used=work+idle+events
 return {available,limit,work,idle,events,used,margin:limit-used,maxQuiet:asleep?(limit-work-events)/asleep:null}
}
if(typeof module!=='undefined')module.exports=arisDay
