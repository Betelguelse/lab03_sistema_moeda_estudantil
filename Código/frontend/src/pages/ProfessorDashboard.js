import React, { useState } from "react";
import { Container, Typography, Grid, Paper, Box as MuiBox, Button, Divider, Avatar, Tabs, Tab } from '@mui/material';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import SendIcon from '@mui/icons-material/Send';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import ListAltIcon from '@mui/icons-material/ListAlt';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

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

export default function ProfessorDashboard() {
  const nomeProfessor = "Maria Eduarda";
  const saldoMoedas = 320.75;
  const extrato = [
    { id: 1, aluno: "Pedro Rolim", motivo: "Projeto entregue", valor: 15 },
    { id: 2, aluno: "Ana Paula", motivo: "Boa participação", valor: 8 },
  ];
  const [tab, setTab] = useState(0);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header estilo wireframe */}
      <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Avatar sx={{ width: 44, height: 44, bgcolor: 'grey.900', fontWeight: 700, fontSize: 24 }}>PF</Avatar>
        <div>
          <div style={{ fontWeight: 600, fontSize: 18 }}>Painel do Professor</div>
          <div style={{ fontSize: 12, color: '#7b7b7b' }}>Wireframes • Professor</div>
        </div>
        <MuiBox flexGrow={1}/>
        <Button variant="outlined" size="small">Guia</Button>
        <Button variant="contained" size="small" sx={{ ml: 1 }}>Ação primária</Button>
      </MuiBox>
      {/* Tabs modernas */}
      <Tabs
        value={tab}
        onChange={(_, newVal) => setTab(newVal)}
        indicatorColor="primary"
        textColor="primary"
        variant="fullWidth"
        sx={{ borderRadius: 2, mb: 3, bgcolor: 'grey.100' }}
      >
        <Tab label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><AccountBalanceWalletOutlinedIcon sx={{ fontSize: 19, mr: 1 }} />Saldo & Envios</span>} />
        <Tab label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><EmojiEventsOutlinedIcon sx={{ fontSize: 19, mr: 1 }} />Reconhecimentos</span>} />
        <Tab label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><GroupOutlinedIcon sx={{ fontSize: 19, mr: 1 }} />Ranking</span>} />
      </Tabs>
      {/* Conteúdo dos tabs */}
      {tab === 0 && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 2, fontSize: 16 }} gutterBottom>
            <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Saldo & Ações
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6} md={3}><Box h={88} label={`Saldo: ${saldoMoedas.toFixed(2)} moedas`} /></Grid>
            <Grid item xs={12} sm={6} md={3}><Box h={88} label="Sparkline 30d" /></Grid>
            <Grid item xs={12} sm={6} md={3}><Box h={88} label="Enviar Moedas" /></Grid>
            <Grid item xs={12} sm={6} md={3}><Box h={88} label="Resgatar Missão" /></Grid>
          </Grid>
          <Section title="Envios Recentes">
            <Grid container spacing={2}>
              {extrato.map((transacao) => (
                <Grid item xs={12} sm={6} md={4} key={transacao.id}>
                  <Box h={64} label={`Aluno: ${transacao.aluno} • ${transacao.motivo} • -${transacao.valor} moedas`} />
                </Grid>
              ))}
            </Grid>
          </Section>
        </Paper>
      )}
      {tab === 1 && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 2, fontSize: 16 }} gutterBottom>
            <EmojiEventsOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Reconhecimentos do Professor
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Missão Aguardando Confirmação" /></Grid>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Missão Aprovada" /></Grid>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Voluntariado Avaliado" /></Grid>
          </Grid>
          <Section title="Últimas conquistas">
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><Box h={64} label="Aluno X: Nota ≥ 8" /></Grid>
              <Grid item xs={12} sm={6}><Box h={64} label="Aluno Y: Participação" /></Grid>
            </Grid>
          </Section>
        </Paper>
      )}
      {tab === 2 && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', mb: 2, fontSize: 16 }} gutterBottom>
            <GroupOutlinedIcon sx={{ fontSize: 20, mr: 1 }} />Ranking de Alunos
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Top 1" /></Grid>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Top 2" /></Grid>
            <Grid item xs={12} sm={6} md={4}><Box h={88} label="Top 3" /></Grid>
          </Grid>
        </Paper>
      )}
      <Divider sx={{ my: 4 }} />
      <MuiBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(6,1fr)' }, gap: 2 }}>
        {['Acessibilidade','Estados vazios','Erros','Toasts','Skeletons','QA'].map((tab) => (
          <MuiBox key={tab} sx={{ bgcolor: 'grey.100', borderRadius: 2, py: 1, px: 0.5, textAlign: 'center', fontSize: 13, color: 'grey.700' }}>{tab}</MuiBox>
        ))}
      </MuiBox>
    </Container>
  );
}
