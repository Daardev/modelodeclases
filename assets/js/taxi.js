class Taxi{
  constructor(tipo, licencia){
    this.tipo = tipo;
    this.licencia = licencia;
  }
  mostrar(){
    console.log(`Tipo de vehiculo: ${this.tipo}, Tipo de licencia: ${this.licencia}`);
  }
}

class Taxitradicional extends Taxi{
  constructor(tipo){
    super(tipo, "A1")
  }
}
class Taxiparticular extends Taxi{
  constructor(tipo){
    super(tipo, "Clase B")
  }
}
class Taxiexpress extends Taxiparticular{
  constructor(tipo = "autos típicos"){
    super(tipo)
  }
}
class Taxipremium extends Taxiparticular{
  constructor(tipo = "autos bacanes"){
    super(tipo)
  }
}
class Cargo{
  constructor(transporte = "Transporte de carga"){
    this.transporte = transporte;
  }
  caracteristica(){
    console.log(`Tipo de vehiculo: ${this.transporte}`);
  }
}

const taxi1 = new Taxitradicional('Techo amarillo');
const taxi2 = new Taxiparticular('Particular');
const taxi3 = new Taxiexpress();
const taxi4 = new Taxipremium(); 
const camion = new Cargo();
taxi1.mostrar();
taxi2.mostrar();
taxi3.mostrar();
taxi4.mostrar();
camion.caracteristica();