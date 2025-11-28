import React from "react";
import { Container, Typography, Grid, Paper, Box as MuiBox, Button, Divider, Avatar } from '@mui/material';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import StoreMallDirectoryOutlinedIcon from '@mui/icons-material/StoreMallDirectoryOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';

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

export default function AlunoDashboard() {
  const nome = "Pedro Rolim";
  const saldoMoedas = 450.5;
  const vantagens = [
    { id: 1, nome: "Café Expresso Grátis", custoMoedas: 25, empresa: "Cafeteria Central" },
    { id: 2, nome: "10% de Desconto na Livraria", custoMoedas: 100, empresa: "Livraria Saber" },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Avatar sx={{ width: 44, height: 44, bgcolor: 'grey.900', fontWeight: 700, fontSize: 24 }}>ME</Avatar>
        <div>
          <div style={{ fontWeight: 600, fontSize: 18 }}>Moeda Estudantil</div>
          <div style={{ fontSize: 12, color: '#7b7b7b' }}>Wireframes • Estudante</div>
        </div>
        <MuiBox flexGrow={1}/>
        <Button variant="outlined" size="small">Guia</Button>
        <Button variant="contained" size="small" sx={{ ml: 1 }}>Ação primária</Button>
      </MuiBox>
      <Grid container spacing={3} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 2, fontSize: 16 }} gutterBottom>
              <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Saldo & Ações
            </Typography>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label={`Saldo: ${saldoMoedas.toFixed(2)} moedas`} /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Sparkline 30d" /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Receber (QR)" /></Grid>
              <Grid item xs={12} sm={6} md={3}><Box h={88} label="Pagar (scan)" /></Grid>
            </Grid>
            <Section title="Missões do dia">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}><Box h={64} label="Presença +5" /></Grid>
                <Grid item xs={12} sm={4}><Box h={64} label="Trabalho entregue +10" /></Grid>
                <Grid item xs={12} sm={4}><Box h={64} label="Voluntariado +8" /></Grid>
              </Grid>
            </Section>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 1, fontSize: 16 }}>
              <StoreMallDirectoryOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Parceiros por perto
            </Typography>
            <Box h={96} label="Mapa mini" />
            <Box h={40} label="Loja A • 1,2 km" />
            <Box h={40} label="Cantina B • 0,3 km" />
            <Button variant="outlined" size="small" fullWidth sx={{ mt: 1 }}>Ver marketplace</Button>
          </Paper>
        </Grid>
      </Grid>
      <Section title="Vantagens para Resgatar" />
      <Grid container spacing={3} sx={{ mb: 2 }}>
        {vantagens.map((vantagem) => (
          <Grid item xs={12} sm={6} md={4} key={vantagem.id}>
            <Box h={88} label={`${vantagem.nome} (${vantagem.empresa}) • ${vantagem.custoMoedas} moedas`} />
          </Grid>
        ))}
      </Grid>
      <Divider sx={{ my: 4 }} />
      <MuiBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(6,1fr)' }, gap: 2 }}>
        {['Acessibilidade','Estados vazios','Erros','Toasts','Skeletons','QA'].map((tab) => (
          <MuiBox key={tab} sx={{ bgcolor: 'grey.100', borderRadius: 2, py: 1, px: 0.5, textAlign: 'center', fontSize: 13, color: 'grey.700' }}>{tab}</MuiBox>
        ))}
      </MuiBox>
    </Container>
  );
}
