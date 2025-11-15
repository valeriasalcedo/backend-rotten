import mongoose from "mongoose";
import { ComentaryModel } from "../../models/comentaryModel.js";
import { FilmModel } from "../../models/filmModel.js";
export class ComentaryController {
    static async createComentary(req, res) {
        try {
            console.log('post comentary controller')
            console.log(req.body)
            const { newReview, film, type } = req.body;
            console.log('el comentario es', newReview)
            //console.log(req.user)
            console.log('el film donde se hizo el comentario es',film)
            const filmAlreadyExists = await FilmModel.verifyFilm({ title: film.titulo });
            console.log('film already exists es ', filmAlreadyExists);
            if (!filmAlreadyExists) {
                console.log('el film no existe');
                console.log(film);
                const newFilm = await FilmModel.insertFilm({
                    title: film.titulo,
                    description: film.descripcion,
                    releaseDate: film.estreno,
                    score: film.rating,
                    image: film.imagen,
                    idFromAPI: film.id,
                    genres: film.generos,
                    type
                });
                console.log('el nuevo film que acabo de agregar a la base de datos es:', newFilm);
                newReview.id_film = newFilm.film._id;
                console.log('ahora new review es:', newReview);
            } else {
                newReview.id_film = filmAlreadyExists._id;
                console.log('el film existe en la bd');
                console.log(film);
                console.log(newReview);
            }
            
            const review = {
                id_user: req.user.id,
                ...newReview
            };
            console.log(review);
            const newComentary = await ComentaryModel.createComentary({ comentary: review });

            console.log('el nuevo comentarios sera:', newComentary);
            res.status(201).json(newComentary);
        } catch (error) {
            console.log(error)
            res.status(400).json({ message: `error en createComentary controller ${error.message}` });
        }
    }

    static async getComentaries(req, res) {
        try {
            const { slug } = req.params;
            const film = await FilmModel.getFilmBySlug(slug);
        
            if (!film) {
                return res.status(404).json({ message: 'No se encontraron comentarios' });
            }
            const { user } = req
            console.log('usuario', user)
            const comentaries = await ComentaryModel.getComentaries({ filmId: film._id });
            // comentaries.forEach(comentary => {
            //     console.log(comentary)
            // });
            res.status(200).json({ mensaje: 'Comentarios recibidos', comentaries, user });
        } catch (error) {
            console.error('Error al obtener comentarios:', error);
            res.status(500).json({ message: 'Error al obtener comentarios' });
        }
    }

    static async getComentaryById(req, res) {
        try {
            const id = req.params.id;
            const comentary = await ComentaryModel.getComentaryById(id);
            res.status(200).json(comentary);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    static async updateComentary(req, res) {
        try {
            console.log('actualizar comentario')
            console.log(req.body)
            console.log(req.params)
            const { id } = req.params;
            const { quote, rating } = req.body;
            const comentary = { quote, rating };
            const updatedComentary = await ComentaryModel.updateComentary({ id, comentary });
            console.log(updatedComentary)
            res.status(200).json({success: true, updatedComentary});
        } catch (error) {
            console.log('error en updateComentary controller', error)
            res.status(400).json({ message: error.message });
        }
    }

    static async deleteComentary(req, res) {
        try {
            console.log(req.params)
            console.log('borrar comentario')
            const { id } = req.params;
            const deletedComentary = await ComentaryModel.deleteComentary(id);
            res.status(200).json({success: true, deletedComentary
            });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    static async deleteUserComentaries(req, res) {
        try {
            console.log('borrar comentarios de usuario')
            const { id } = req.user;
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}