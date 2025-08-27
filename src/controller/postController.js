import Post from "../model/postModel.js";

export const getAllPost = async (req, res, next) => {
    try {
        const posts = await Post.findAll();
        res.json(posts);
    } catch (error) {
        next(error);
    }
};

export const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if(!post) return res.status(404).json({ message: "Post not found"});
        return res.json(post);
    } catch (error) {
        next(error);
    }
};

export const createPost = async (req, res, next) => {
    try {
        const {title, content, author} = req.body;
        if(!title) return res.status(400).json({message: "Title is required"});
        if(!content) return res.status(400).json({message: "Content is required"});
        if(!author) return res.status(400).json({message: "Author is required"});

        const newPost = await Post.create({ title, content, author });
        res.status(201).json(newPost);
    } catch (error) {
        next(error);
    }
};

export const updatePost = async (req, res, next) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if(!post) return res.status(404).json({message: "Post not found"});
        
        const {title, content, author } = req.body;
        if(title !== undefined) post.title = title;
        if(content !== undefined) post.content = content;
        if(author !== undefined) post.author = author;

        await post.save();
        res.status(200).json(post);
    } catch (error) {
        next(error);
    }
};

export const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if(!post) return res.status(404).json({message: "Post not found"});

        await post.destroy();
        return res.status(200).json({ message: "Task deleted succesfully"});
    } catch (error) {
        next(error);
    }
}