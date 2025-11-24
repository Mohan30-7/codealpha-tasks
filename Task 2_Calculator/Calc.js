const screen = document.getElementById('screen');
const keys = document.querySelector('.keys');
let expression = '';
function updateScreen(){
  screen.textContent = expression === '' ? '0' : expression;
}
function safeEvaluate(expr){
  if(!/^[0-9+\-*/().\s]+$/.test(expr)) return 'Error';
  try{
    const result = Function(`"use strict";return (${expr})`)();
    if(result === Infinity || result === -Infinity || Number.isNaN(result)) return 'Error';
    return parseFloat(result.toFixed(10)).toString();
  }catch(e){
    return 'Error';
  }
}
keys.addEventListener('click', (e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const val = btn.dataset.val;
  const fn = btn.dataset.fn;
  if(fn === 'clear'){ expression = ''; updateScreen(); return; }
  if(fn === 'back'){ expression = expression.slice(0,-1); updateScreen(); return; }
  if(fn === 'equals'){
    const res = safeEvaluate(expression);
    expression = (res === 'Error') ? '' : res;
    updateScreen();
    return;
  }
  if(val){
    if(val === '.'){
      const tokens = expression.split(/[\+\-\*\/\s]/);
      const last = tokens[tokens.length-1];
      if(last.includes('.')) return;
      if(last === '') expression += '0';
    }
    expression += val;
    updateScreen();
  }
});
document.addEventListener('keydown', (e)=>{
  if(/[0-9]/.test(e.key) || ['+','-','*','/','.','(',')'].includes(e.key)){
    expression += e.key;
    updateScreen();
    return;
  }
  if(e.key === 'Enter' || e.key === '='){ e.preventDefault(); const r = safeEvaluate(expression); expression = r === 'Error' ? '' : r; updateScreen(); return;}
  if(e.key === 'Backspace'){ expression = expression.slice(0,-1); updateScreen(); return; }
  if(e.key === 'Escape'){ expression = ''; updateScreen(); return; }
});
updateScreen();
