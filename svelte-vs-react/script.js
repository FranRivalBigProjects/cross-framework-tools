const res=document.getElementById('res');
function run(){
  const a=parseFloat(document.getElementById('a').value||'0');
  const b=parseFloat(document.getElementById('b').value||'0');
  if(a===b){res.innerText='Equal performance'; return;}
  res.innerText = a>b ? 'Framework A wins' : 'Framework B wins';
}