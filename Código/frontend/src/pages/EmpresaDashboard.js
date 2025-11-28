<<<<<<< Updated upstream
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Container, Typography, Paper, Box, Tabs, Tab, TextField, Button, Grid, Card, CardContent, 
  CardActions, IconButton, Dialog, DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleIcon from '@mui/icons-material/AddCircle';

const VantagemForm = ({ vantagem, onSave, onCancel }) => {
  const [formData, setFormData] = useState(vantagem || { nome: '', descricao: '', custoMoedas: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <DialogContent>
        <TextField name="nome" value={formData.nome} onChange={handleChange} fullWidth margin="normal" label="Nome da Vantagem" required />
        <TextField name="custoMoedas" value={formData.custoMoedas} onChange={handleChange} fullWidth margin="normal" label="Custo em Moedas" type="number" required />
        <TextField name="descricao" value={formData.descricao} onChange={handleChange} fullWidth margin="normal" label="Descrição" multiline rows={3} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="contained">Salvar</Button>
      </DialogActions>
    </Box>
  );
};

export default function EmpresaDashboard() {
  const [empresa] = useState(JSON.parse(localStorage.getItem('user')));
  const [vantagens, setVantagens] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingVantagem, setEditingVantagem] = useState(null);

  const fetchVantagens = async () => {
    try {
        // **BACKEND:** Crie o endpoint GET /api/empresas/{id}/vantagens
        const response = await api.get(`/empresas/${empresa.id}/vantagens`);
        setVantagens(response.data);
    } catch (error) {
        console.error("Erro ao buscar vantagens", error);
    }
  };

  useEffect(() => {
    fetchVantagens();
  }, [empresa.id]);

  const handleOpenModal = (vantagem = null) => {
    setEditingVantagem(vantagem);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setEditingVantagem(null);
    setOpenModal(false);
  };

  const handleSaveVantagem = async (vantagemData) => {
    const dataToSave = { ...vantagemData, empresaParceira: { id: empresa.id } };
    try {
      if (editingVantagem) {
        // **UPDATE:** Usa o endpoint PUT /api/vantagens/{id}
        await api.put(`/vantagens/${editingVantagem.id}`, dataToSave);
      } else {
        // **CREATE:** Usa o endpoint POST /api/vantagens
        await api.post('/vantagens', dataToSave);
      }
      fetchVantagens(); // Re-fetch para atualizar a lista
      handleCloseModal();
    } catch (error) {
      console.error("Erro ao salvar vantagem", error);
    }
  };

  const handleDeleteVantagem = async (id) => {
    if (window.confirm('Tem certeza que deseja remover esta vantagem?')) {
      try {
        // **DELETE:** Usa o endpoint DELETE /api/vantagens/{id}
        await api.delete(`/vantagens/${id}`);
        fetchVantagens(); // Re-fetch para atualizar a lista
      } catch (error) {
        console.error("Erro ao deletar vantagem", error);
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">Gestão de Vantagens</Typography>
        <Button variant="contained" startIcon={<AddCircleIcon />} onClick={() => handleOpenModal()}>
          Nova Vantagem
        </Button>
      </Box>
      <Paper sx={{ p: 2 }}>
        <Grid container spacing={3}>
          {vantagens.map((vantagem) => (
            <Grid item xs={12} sm={6} md={4} key={vantagem.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">{vantagem.nome}</Typography>
                  <Typography variant="body2" color="text.secondary">{vantagem.descricao}</Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 2 }}>{vantagem.custoMoedas} moedas</Typography>
                </CardContent>
                <CardActions>
                  <IconButton onClick={() => handleOpenModal(vantagem)}><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDeleteVantagem(vantagem.id)}><DeleteIcon color="error" /></IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        {vantagens.length === 0 && <Typography sx={{mt: 3, textAlign: 'center'}}>Nenhuma vantagem cadastrada.</Typography>}
      </Paper>
      
      <Dialog open={openModal} onClose={handleCloseModal} fullWidth maxWidth="sm">
        <DialogTitle>{editingVantagem ? 'Editar Vantagem' : 'Adicionar Nova Vantagem'}</DialogTitle>
        <VantagemForm vantagem={editingVantagem} onSave={handleSaveVantagem} onCancel={handleCloseModal} />
      </Dialog>
=======
import React from "react";
import { Container, Typography, Grid, Paper, Box as MuiBox, Button, Divider, Avatar } from '@mui/material';
import StoreMallDirectoryOutlinedIcon from '@mui/icons-material/StoreMallDirectoryOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';

const Box = ({ h = 64, label = "" }) => (
  <MuiBox sx={{
    bgcolor: 'grey.200',
    borderRadius: 3,
    height: h,
    minHeight: h,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'grey.600',
    fontSize: 13,
    fontWeight: 500
  }}>{label}</MuiBox>
);

const Section = ({ title, children }) => (
  <MuiBox sx={{ my: 3 }}>
    <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
      <MuiBox sx={{ width: 6, height: 24, bgcolor: 'grey.300', borderRadius: 2 }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'grey.800', fontSize: 14 }}>{title}</Typography>
    </MuiBox>
    {children}
  </MuiBox>
);

export default function EmpresaDashboard() {
  const nomeEmpresa = "Cafeteria Central";
  const vantagens = [
    { id: 1, nome: "10% de Desconto", custoMoedas: 100 },
    { id: 2, nome: "Brinde Especial", custoMoedas: 200 },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Avatar sx={{ width: 44, height: 44, bgcolor: 'grey.900', fontWeight: 700, fontSize: 24 }}>EP</Avatar>
        <div>
          <div style={{ fontWeight: 600, fontSize: 18 }}>Portal da Empresa</div>
          <div style={{ fontSize: 12, color: '#7b7b7b' }}>Wireframes • Empresa</div>
        </div>
        <MuiBox flexGrow={1}/>
        <Button variant="outlined" size="small">Guia</Button>
        <Button variant="contained" size="small" sx={{ ml: 1 }}>Exportar CSV</Button>
      </MuiBox>
      <Grid container spacing={3} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 2, fontSize: 16 }} gutterBottom>
              <StoreMallDirectoryOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Dashboard
            </Typography>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Recebimentos (30d)" /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Tíquete médio" /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Clientes atendidos" /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Reembolsos" /></Grid>
            </Grid>
            <Section title="Minhas Vantagens">
              <Grid container spacing={2}>
                {vantagens.map((vant) => (
                  <Grid item xs={12} sm={6} md={4} key={vant.id}>
                    <Box h={64} label={`${vant.nome} • ${vant.custoMoedas} moedas`} />
                  </Grid>
                ))}
                <Grid item xs={12} md={12}>
                  <Button variant="outlined" size="small" fullWidth sx={{ mt: 2 }}>Cadastrar Nova Vantagem</Button>
                </Grid>
              </Grid>
            </Section>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 1, fontSize: 16 }}>
              <CardGiftcardOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Campanhas & Resumos
            </Typography>
            <Box h={40} label="Campanha Ativa: 10% off" />
            <Box h={40} label="Cupons restantes: 20" />
            <Box h={40} label="Nova campanha" />
            <Button variant="outlined" size="small" fullWidth sx={{ mt: 1 }}>Gerenciar Campanhas</Button>
          </Paper>
        </Grid>
      </Grid>
      <Divider sx={{ my: 4 }} />
      <MuiBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(6,1fr)' }, gap: 2 }}>
        {['Acessibilidade','Estados vazios','Erros','Toasts','Skeletons','QA'].map((tab) => (
          <MuiBox key={tab} sx={{ bgcolor: 'grey.100', borderRadius: 2, py: 1, px: 0.5, textAlign: 'center', fontSize: 13, color: 'grey.700' }}>{tab}</MuiBox>
        ))}
      </MuiBox>
>>>>>>> Stashed changes
    </Container>
  );
}
