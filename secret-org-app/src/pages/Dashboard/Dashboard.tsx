import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Card, 
  CardContent,
  LinearProgress,
  Chip,
  Avatar,
  Badge
} from '@mui/material';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import { AnimatedCard, GlowButton } from '../../components/AnimatedComponents';
import { useRecruits } from '../../context/RecruitContext';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import GroupIcon from '@mui/icons-material/Group';
import AssignmentIcon from '@mui/icons-material/Assignment';

// Mock real-time data
const generateData = () => ({
  activeAgents: Math.floor(Math.random() * 50) + 100,
  activeMissions: Math.floor(Math.random() * 20) + 15,
  threatLevel: Math.floor(Math.random() * 30) + 40,
  systemHealth: Math.floor(Math.random() * 10) + 90,
});

const chartData = [
  { name: 'Jan', agents: 120, missions: 25, threats: 8 },
  { name: 'Feb', agents: 135, missions: 30, threats: 12 },
  { name: 'Mar', agents: 148, missions: 28, threats: 6 },
  { name: 'Apr', agents: 162, missions: 35, threats: 15 },
  { name: 'May', agents: 180, missions: 42, threats: 9 },
  { name: 'Jun', agents: 195, missions: 38, threats: 11 },
];

const Dashboard: React.FC = () => {
  const { recruits } = useRecruits();
  const [realTimeData, setRealTimeData] = useState(generateData());
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(generateData());
      setLastUpdate(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ title, value, icon, color, trend }: any) => (
    <AnimatedCard delay={0.1}>
      <Card sx={{ height: '100%', background: 'rgba(26, 26, 46, 0.95)' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {title}
              </Typography>
              <motion.div
                key={value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Typography variant="h3" color={color} fontWeight="bold">
                  {value}
                </Typography>
              </motion.div>
              {trend && (
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  <TrendingUpIcon sx={{ color: 'success.main', mr: 0.5 }} />
                  <Typography variant="body2" color="success.main">
                    +{trend}% from last month
                  </Typography>
                </Box>
              )}
            </Box>
            <Avatar sx={{ bgcolor: color, width: 64, height: 64 }}>
              {icon}
            </Avatar>
          </Box>
        </CardContent>
      </Card>
    </AnimatedCard>
  );

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h2" sx={{ 
            fontWeight: 800, 
            background: 'linear-gradient(45deg, #00e5ff 30%, #ff3d71 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Command Center
          </Typography>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" color="text.secondary">
              Last Update: {lastUpdate.toLocaleTimeString()}
            </Typography>
            <Chip 
              label="LIVE" 
              color="success" 
              size="small" 
              sx={{ fontWeight: 'bold' }}
            />
          </Box>
        </Box>
      </motion.div>

      {/* Real-time Stats */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 250px', minWidth: 250 }}>
          <StatCard
            title="Active Agents"
            value={realTimeData.activeAgents}
            icon={<GroupIcon />}
            color="primary.main"
            trend={8}
          />
        </Box>
        <Box sx={{ flex: '1 1 250px', minWidth: 250 }}>
          <StatCard
            title="Active Missions"
            value={realTimeData.activeMissions}
            icon={<AssignmentIcon />}
            color="secondary.main"
            trend={12}
          />
        </Box>
        <Box sx={{ flex: '1 1 250px', minWidth: 250 }}>
          <StatCard
            title="Threat Level"
            value={`${realTimeData.threatLevel}%`}
            icon={<SecurityIcon />}
            color="warning.main"
          />
        </Box>
        <Box sx={{ flex: '1 1 250px', minWidth: 250 }}>
          <StatCard
            title="System Health"
            value={`${realTimeData.systemHealth}%`}
            icon={<TrendingUpIcon />}
            color="success.main"
            trend={5}
          />
        </Box>
      </Box>

      {/* Charts */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 600px', minWidth: 600 }}>
          <AnimatedCard delay={0.3}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                Operations Overview
              </Typography>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorAgents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#00e5ff" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorMissions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff3d71" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ff3d71" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#ffffff" />
                  <YAxis stroke="#ffffff" />
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(26, 26, 46, 0.95)', 
                      border: '1px solid rgba(0, 229, 255, 0.3)',
                      borderRadius: 8
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="agents" 
                    stroke="#00e5ff" 
                    fillOpacity={1} 
                    fill="url(#colorAgents)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="missions" 
                    stroke="#ff3d71" 
                    fillOpacity={1} 
                    fill="url(#colorMissions)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Paper>
          </AnimatedCard>
        </Box>
        
        <Box sx={{ flex: '1 1 350px', minWidth: 350 }}>
          <AnimatedCard delay={0.4}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                Recent Recruits
              </Typography>
              <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                {recruits.slice(-5).map((recruit, index) => (
                  <motion.div
                    key={recruit.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      p: 2, 
                      mb: 1,
                      borderRadius: 2,
                      bgcolor: 'rgba(0, 229, 255, 0.05)',
                      border: '1px solid rgba(0, 229, 255, 0.1)'
                    }}>
                      <Badge
                        color="success"
                        variant="dot"
                        sx={{ mr: 2 }}
                      >
                        <Avatar src={recruit.avatarUrl} />
                      </Badge>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {recruit.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {recruit.role}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </Paper>
          </AnimatedCard>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
