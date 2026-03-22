const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://grupo-08:grupo-08@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
    .then(async () => {
    console.log('Conexión exitosa a MongoDB');
    await insertSuperHero();           // insertar
    await updateSuperHero('Spiderman'); // actualizar
    await deleteSuperHero('Spiderman'); // eliminar
    await findSuperHeroes();           // buscar

})
    .catch(error => console.error('Error al conectar a MongoDB:', error));

const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true },
    edad: { type: Number, min: 0 },
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now },
    creador: String
}, { collection: 'Grupo-08' });

const SuperHero = mongoose.model('SuperHero', superheroSchema);

async function insertSuperHero() {
    try {
    const hero = new SuperHero({
        nombreSuperHeroe: 'Spiderman',
        nombreReal: 'Peter Parker',
        edad: 25,
        planetaOrigen: 'Tierra',
        debilidad: 'Radioactiva',
        poderes: ['Trepar paredes', 'Sentido arácnido', 'Super fuerza', 'Agilidad'],
        aliados: ['Ironman'],
        enemigos: ['Duende Verde'],
        creador: 'Martin'
    });

    await hero.save();
    console.log('Superhéroe insertado:', hero.nombreSuperHeroe);
} catch (error) {
    console.error(error);
}
}
// actualizar documento
async function updateSuperHero(nombreSuperHeroe) {
    try {
    const result = await SuperHero.updateOne(
        { nombreSuperHeroe: nombreSuperHeroe },
        { $set: { edad: 26 } }
    );

    console.log('Resultado de la actualización:', result);

} catch (error) {
    console.error(error);
}
}
//eliminar documento mostrando el nombre del superhéroe
//async function deleteSuperHero(nombreSuperHeroe) {
  //try {
    //const result = await SuperHero.deleteOne({
      //nombreSuperHeroe: nombreSuperHeroe
    //});

    //if (result.deletedCount === 0) {
      //console.log('No se encontró el superhéroe');
    //} else {
      //console.log('Superhéroe eliminado:', nombreSuperHeroe);
    //}

  //} catch (error) {
    //console.error(error);
  //}
//}
async function deleteSuperHero(nombreSuperHeroe) {
    try {
        const result = await SuperHero.deleteOne({
        nombreSuperHeroe: nombreSuperHeroe
    });

    console.log('Superhéroe eliminado:', result);

} catch (error) {
    console.error(error);
}
}
async function findSuperHeroes() { 

const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' }); 
console.log('Superhéroes encontrados:', heroes); 
} 
