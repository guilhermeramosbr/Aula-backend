import Livro from "../models/Livro.js";

class LivroController {

    static async listarLivros(req, res) {
        try {
            const livros = await Livro.find();
            res.status(200).json(livros);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    static async listarLivroPorId(req, res) {
        try {
            const { id } = req.params;
            const livro = await Livro.findById(id);
            if (!livro) {
                return res.status(404).json({ message: 'Livro não encontrado' });
            }
            res.status(200).json(livro);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    static async cadastrarLivro(req, res) {
        try {
            const { titulo, editora, preco, paginas } = req.body;
            const novoLivro = await Livro.create({ titulo, editora, preco, paginas });
            res.status(201).json(novoLivro);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao cadastrar livro', error: error.message });
        }
    }
    static async atualizarLivro(req, res) {
        try {
            const { id } = req.params;
            const { titulo, editora, preco, paginas } = req.body;
            const livro = await Livro.findByIdAndUpdate(id, { titulo, editora, preco, paginas }, { new: true });
            if (!livro) {
                return res.status(404).json({ message: 'Livro não encontrado' });
            }
            res.status(200).json(livro);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    static async excluirLivro(req, res) {
        try {
            const { id } = req.params;
            const livro = await Livro.findByIdAndDelete(id);
            if (!livro) {
                return res.status(404).json({ message: 'Livro não encontrado' });
            }
            res.status(200).json({ message: 'Livro excluído com sucesso' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default LivroController;