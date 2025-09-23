// server.js atualizado para usar SendGrid
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sgMail = require('@sendgrid/mail');

// Configura a chave da API do SendGrid a partir das variáveis de ambiente
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const app = express();
const PORT = process.env.PORT || 3000;

const corsOptions = {
    origin: process.env.CLIENT_ORIGIN || '*',
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json());

app.post('/send-email', async (req, res) => {
    const { nm_empresa, email, area_negocio, dimensao_estoque, clientes_ativos, relacao_fornecedores, tecnologias_atuais, urgencia, beneficios, prazo } = req.body;

    const emailContent = `
        <h1>Novo Formulário de Contato</h1>
        <p><strong>Nome da Empresa:</strong> ${nm_empresa}</p>
        <p><strong>Email de Contato:</strong> ${email}</p>
        <p><strong>Área de Negócio:</strong> ${area_negocio}</p>
        <p><strong>Dimensão do Estoque:</strong> ${dimensao_estoque}</p>
        <p><strong>Clientes Ativos:</strong> ${clientes_ativos}</p>
        <p><strong>Relação com Fornecedores:</strong> ${relacao_fornecedores}</p>
        <p><strong>Tecnologias Atuais:</strong> ${tecnologias_atuais ? tecnologias_atuais.join(', ') : 'N/A'}</p>
        <p><strong>Urgência:</strong> ${urgencia}</p>
        <p><strong>Benefícios Esperados:</strong> ${beneficios ? beneficios.join(', ') : 'N/A'}</p>
        <p><strong>Prazo:</strong> ${prazo}</p>
    `;

    const msg = {
        to: process.env.EMAIL_TO,
        from: process.env.EMAIL_FROM,
        subject: `Novo Formulário: ${nm_empresa || 'Empresa desconhecida'}`,
        html: emailContent,
    };

    try {
        await sgMail.send(msg);
        console.log('E-mail enviado com sucesso pelo SendGrid!');
        res.status(200).json({ success: true, message: 'E-mail enviado com sucesso!' });
    } catch (error) {
        console.error('Erro ao enviar e-mail com SendGrid:', error.response.body);
        res.status(500).json({ success: false, error: 'Erro ao enviar e-mail. Tente novamente.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});