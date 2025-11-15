import { FilmModel } from "../../models/filmModel.js";
import { UserModel } from "../../models/userModel.js";

export class FilmController {
    static async postFilm(req, res) {
        try {
            const { title, description, releaseDate, score, image, slug, genres, fromReview, source } = req.body;
            console.log('req.user es', req.user);
            console.log(req.body)
            // Verifica si la pe lícula ya existe en la base de datos
            const filmExists = await FilmModel.verifyFilm({ title });
            console.log(filmExists)
            if (filmExists && !fromReview) {
                console.log(filmExists)
                const user = await UserModel.addFilmToWatchList({ userId: req.user.id, film: filmExists });
                return res.status(200).json({ success: false, message: 'La pelicula ya existe en la base de datos.' });
            }

            // Inserta la película en la base de datos
            const {film} = await FilmModel.insertFilm({ title, description, releaseDate, score, image, idFromAPI: slug, genres, type: source });

            // Convierte el filmId a ObjectId antes de agregarlo a la lista de seguimiento
            
            console.log('el id del usuario es', req.user.id);
            console.log('la peli es', film);
            const user = await UserModel.addFilmToWatchList({ userId: req.user.id, film });

            res.status(200).json({ ...film, ...user });
        } catch (error) {
            console.log(error)
            res.status(400).json({ success: false, error: error.message });
        }
    }

    static async getFilmByTitle(req, res){
        try {
            console.log('holi')
            const { title } = req.params
            console.log('titulo en el controlador', title)
            const film = await FilmModel.getFilmByTitle({title})
            res.status(200).json({
                success: true,
                film
            })
        } catch (error) {
            console.error(error)
            res.status(400).json({
                success: false,
                error: error.message
            })
        }
    }

    static async getFilmsByGenres(req, res) {
        try {
            const { genre } = req.params;
            console.log(req.params)
            console.log(genre) // Suponiendo que los géneros se envían en el cuerpo de la solicitud
            const films = await FilmModel.getFilmsByGenres({genres: genre});
            res.status(200).json({
                success: true,
                films
            });
        } catch (error) {
            console.error(error);
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getFilmsByRatings(req, res){
        try{
            const {inf, sup} = req.params;
            const films = await FilmModel.getFilmsByRating({inf, sup});
            res.status(200).json({
                success: true,
                films
            })
        }catch(error){
            console.error(error);
            res.status(400).json({
                success: false,
                error: error.message
            })
        }
    }
}