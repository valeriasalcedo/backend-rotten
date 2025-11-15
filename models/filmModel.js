import { Film } from "../utils/db/Film.js";

export class FilmModel {
    static async insertFilm({ title, description, releaseDate, score, image, idFromAPI, genres, type }) {
        try {
            const film = new Film({ title, description, releaseDate, score, image, idFromAPI, genres, type });
            await film.save();
            return { success: true, mensaje: 'Pelicula o serie insertada con exito', film };
        } catch (error) {
            throw error;
        }
    }

    static async readFilmsFromDB(){
        try {
            const films = await Film.find()
            return films
        } catch (error) {
            throw error
        }
    }

    static async verifyFilm({ title }) {
        try {
            const film = await Film.findOne({ title: new RegExp(`^${title}$`, 'i') });
            return film
        } catch (error) {
            throw error;
        }
    }

    static async getFilmBySlug(slug) {
        try {
            console.log('slug en model', slug)
            console.log(typeof slug)
            const film = await Film.findOne({ idFromAPI: slug });
            //console.log('el film',film)
            return film;
        }catch(error){
            throw error;
        }
    }

    static async getFilmByTitle({ title }) {
        try {
            const regex = new RegExp(title, 'i'); 
            const films = await Film.find({ title: regex });
            return films;
        } catch (error) {
            throw error;
        }
    }

    static async getFilmsByGenres({genres}) {
        try {
            const films = await Film.find({ genres: { $in: genres } });
            console.log(films)
            return films;
        } catch (error) {
            throw error;
        }
    }

    static async getFilmsByRating({inf, sup}){
        try{
            const films = await Film.find({score: {$gte: inf, $lte: sup}});
            console.log(films)
            return films;
        }catch(error){
            throw error;
        }
    }
}