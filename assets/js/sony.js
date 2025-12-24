class Producto {
  constructor(props) {
    this.nombre = props.nombre;
    this.modelo = props.modelo;
    this.precio = props.precio;
    this.caracteristicas = props.caracteristicas;
    this.especificaciones = props.especificaciones;
    this.sku = props.sku;
  }
  mostrar(){
    console.table({
      nombre: this.nombre, 
      modelo: this.modelo, 
      precio: this.precio, 
      caracteristicas: this.caracteristicas, 
      especificaciones: this.especificaciones, 
      sku:this.sku
    });
  }
}

//Clase Televisor
class Televisor extends Producto{
  constructor(props){
    super(props)
    this.pulgadas = props.pulgadas;
    this.tipoPantalla = props.tipoPantalla;
  }
  mostrar(){
    super.mostrar()
    console.table({
      "Pulgadas": this.pulgadas,
      "Pantalla": this.tipoPantalla
  });
  }
}

//Clase Camara
class Camara extends Producto{
  constructor(props){
    super(props)
    this.sensor = props.sensor;
    this.pixeles = props.pixeles;
  }
  mostrar(){
    super.mostrar();
    console.table({
      "Tipo de sensor": this.sensor, 
      "Número de pixeles": this.pixeles
  });
  }
}

//Clase Audifonos
class Audifonos extends Producto{
  constructor(props){
    super(props)
    this.inalambrico = props.inalambrico;// true o false
    this.cancelacionRuido = props.cancelacionRuido;
    this.perfil = props.perfil;
  }
  mostrar(){
    super.mostrar()
    console.table({
      "Inalambricos":this.inalambrico, 
      "Cancelación de ruido": this.cancelacionRuido, 
      "Perfil de usuario": this.perfil
  });
  }
}

//Televisores
const televisor1 = new Televisor({
  nombre:"SONY", 
  modelo:"BRAVIA 5", 
  precio:1069990, 
  caracteristicas:"contraste sorprendente", 
  especificaciones:{
    tipo:"Smart TV",
  }, 
  sku:10002, 
  pulgadas:55, 
  tipoPantalla:"Mini LED",
})

//camaras
const camara1 = new Camara({
  nombre:"Cámara Hibrida", 
  modelo:"a7 V", 
  precio:2699990, 
  caracteristicas:'Sensor de imagen CMOS Exmor RS™', 
  especificaciones:{
    sensor:"Full frame",
  }, 
  sku:1000001, 
  sensor:"Full-frame de 35 mm", 
  pixeles:"Aprox. 35,7 megapíxeles"});

//Audifonos
const audifono1 = new Audifonos({
  nombre:'Sony', 
  modelo:"INZONE H3", 
  precio: 56990, 
  caracteristicas:"Sonido espacial 360", 
  especificaciones:{
    peso: "299gr",
    longuitudcable: "1.2m",
    iman: "neodimio"
  }, 
  sku: 100004, 
  inalambrico: true, 
  cancelacionRuido: true, 
  perfil: "Estudio Profesional",
});


audifono1.mostrar()
camara1.mostrar();
televisor1.mostrar();