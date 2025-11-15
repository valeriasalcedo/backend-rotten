import {Comentary} from '../utils/db/Comentary.js';

export class ComentaryModel {
    static async createComentary({comentary}) {
        try {
            console.log('post comentary model')
            console.log(comentary);
            const newComentary = new Comentary({comentario: comentary.quote, 
                                                rating: comentary.rating, 
                                                id_user: comentary.id_user, 
                                                id_film: comentary.id_film});
            await newComentary.save();
            console.log('new comentary', newComentary)
            return newComentary
        } catch (error) {
            throw error;
        }
    }

    static async getComentaries({filmId}) {
        try {
            //console.log('id en model', filmId)
            const comentarios =  await Comentary.find({ id_film: filmId })
            .populate({
                path: 'id_user',
                select: 'username email' // Especifica los campos que deseas incluir
            })
            .populate({
                path: 'id_film',
                select: 'title' 
            });
            return comentarios;
        } catch (error) {
            throw error;
        }
    }

    static async getComentaryById(id) {
        try {
            return await Comentary.findById(id);
        } catch (error) {
            throw error;
        }
    }

    static async updateComentary({id, comentary}) {
        try {
            console.log('update comentary model', comentary)
            const updatedComentary = await Comentary.findOne({ _id: id });
            updatedComentary.comentario = comentary.quote;
            updatedComentary.rating = comentary.rating;
            await updatedComentary.save();
            console.log('updatedComentary', updatedComentary)
            return updatedComentary;
        } catch (error) {
            console.log('error en updateComentary model', error)
            throw error;
        }
    }

    static async deleteComentary(id) {
        try {
            return await Comentary.findByIdAndDelete(id);
        } catch (error) {
            throw error;
        }
    }

    static async deleteComentaries({userId}) {
        try {
            await Comentary.deleteMany({ id_user: userId });
            return {success: true, mensaje: 'Comentarios del usuario eliminados'};
        } catch (error) {
            throw error;
        }
    }
}