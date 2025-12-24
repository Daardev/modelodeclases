const boton = document.getElementById('boton');
let numeroBase = Math.floor(Math.random()*10) + 1;

class Sumatoria{
  constructor(base){
    this.base = base;
    console.log(`Sumatoria iniciada en: ${this.base}`)
  }
  sumar(){
    let acumulador = 0;
    for(let i = 1; i <= this.base; i++){
      acumulador = acumulador + i;
      console.log(acumulador)
    }
    this.base = this.base + 1;
    console.log(`Resultado ${acumulador}`);
    
  }
}

const nuevaSuma = new Sumatoria(numeroBase);
boton.addEventListener('click', ()=>{
  nuevaSuma.sumar();
})
console.log(numeroBase)