import Router from 'express'
import { FilmController } from '../controllers/filmController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

export const filmRouter = Router()

filmRouter.get('/getFilms', )
filmRouter.get('/getFilms/:filmId')
filmRouter.get('/getFilms/tvShows')
filmRouter.get('/getFilms/movies')
filmRouter.post('/postFilm', authMiddleware, FilmController.postFilm)
filmRouter.get('/searchFilm/byTitle/:title', FilmController.getFilmByTitle)
filmRouter.get('/searchFilm/byGenre/:genre', FilmController.getFilmsByGenres)
//filmRouter.get('/searchFilm/byReleaseDate/:releaseDate')
filmRouter.get('/searchFilm/byRating/:inf/:sup', FilmController.getFilmsByRatings)
