import Product from '../model/Product.js';
import { Op } from 'sequelize';

// GET - Listar todos os produtos
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar produtos',
      error: error.message
    });
  }
};

// GET - Buscar produto por ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar produto',
      error: error.message
    });
  }
};

// POST - Adicionar novo produto
export const createProduct = async (req, res) => {
  try {
    const { nome, descricao, preco, quantidade, categoria, sku } = req.body;

    if (!nome || !preco || !quantidade || !sku) {
      return res.status(400).json({
        success: false,
        message: 'Campos obrigatórios: nome, preco, quantidade, sku'
      });
    }

    const existingProduct = await Product.findOne({ where: { sku } });
    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: 'SKU já existe'
      });
    }

    const product = await Product.create({
      nome,
      descricao,
      preco,
      quantidade,
      categoria,
      sku
    });

    res.status(201).json({
      success: true,
      message: 'Produto criado com sucesso',
      data: product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      error: error.message
    });
  }
};

// PUT - Substituição total do produto
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, descricao, preco, quantidade, categoria, sku } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produto não encontrado'
      });
    }

    if (!nome || !preco || !quantidade || !sku) {
      return res.status(400).json({
        success: false,
        message: 'Campos obrigatórios: nome, preco, quantidade, sku'
      });
    }

    const existingProduct = await Product.findOne({ 
      where: { 
        sku,
        id: { [Op.ne]: id }
      } 
    });
    
    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: 'SKU já existe em outro produto'
      });
    }

    await product.update({
      nome,
      descricao,
      preco,
      quantidade,
      categoria,
      sku
    });

    res.status(200).json({
      success: true,
      message: 'Produto atualizado com sucesso',
      data: product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao atualizar produto',
      error: error.message
    });
  }
};

// PATCH - Atualização parcial do produto
export const partialUpdateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produto não encontrado'
      });
    }

    if (updates.sku) {
      const existingProduct = await Product.findOne({ 
        where: { 
          sku: updates.sku,
          id: { [Op.ne]: id }
        } 
      });
      
      if (existingProduct) {
        return res.status(409).json({
          success: false,
          message: 'SKU já existe em outro produto'
        });
      }
    }

    await product.update(updates);

    res.status(200).json({
      success: true,
      message: 'Produto atualizado parcialmente com sucesso',
      data: product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao atualizar produto',
      error: error.message
    });
  }
};

// DELETE - Excluir produto (com controle de acesso)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produto não encontrado'
      });
    }

    await product.destroy();

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao excluir produto',
      error: error.message
    });
  }
};