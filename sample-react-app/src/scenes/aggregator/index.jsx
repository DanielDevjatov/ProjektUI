import {
  Box,
  Typography,
  useTheme,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Divider,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import { useEffect, useState, useCallback } from "react";

const Aggregator = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // --- Automation ---
  const [autoMode, setAutoMode] = useState(false);
  const [interval, setInterval] = useState(15);

  // Credentials received from Agents
  const [credentials] = useState([
    { agent: "Agent001", type: "ConsentCredential", mw: 5 },
    { agent: "Agent002", type: "ConsentCredential", mw: 8 },
    { agent: "Agent003", type: "ConsentCredential", mw: 6 },
  ]);

  // Aggregation Logs
  const [logs, setLogs] = useState([]);

  // --- Pipeline incl. TSO delivery ---
  const createPresentationPipeline = useCallback(() => {
    const totalMW = credentials.reduce((sum, c) => sum + c.mw, 0);

    // Simulated pipeline steps
    const zkpCreated = true;
    const presentationCreated = zkpCreated;
    const sentToTSO = presentationCreated;

    setLogs((prev) => [
      {
        time: new Date().toLocaleString(),
        id: Math.random().toString(36).substring(2, 10),
        agents: credentials.length,
        totalMW,
        zkp: zkpCreated,
        presentation: presentationCreated,
        tsoDelivery: sentToTSO,
        status: sentToTSO ? "DELIVERED_TO_TSO" : "FAILED",
      },
      ...prev,
    ]);
  }, [credentials]);

  // --- Automation logic (FIXED) ---
  useEffect(() => {
    if (!autoMode) return;

    const timer = setInterval(() => {
      createPresentationPipeline();
    }, interval * 60 * 1000);

    return () => clearInterval(timer);
  }, [autoMode, interval, createPresentationPipeline]);

  return (
    <Box m="20px">
      <Header
        title="Aggregator"
        subtitle="Aggregate Credentials, Create ZKP & Deliver to TSO"
      />

      {/* AUTOMATION */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]} mb="10px">
          Automation
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={autoMode}
              onChange={() => setAutoMode(!autoMode)}
            />
          }
          label="Enable automatic aggregation, ZKP & TSO delivery"
        />

        <Box mt="10px" width="200px">
          <Typography variant="body2">Interval</Typography>
          <Select
            fullWidth
            value={interval}
            onChange={(e) => setInterval(e.target.value)}
          >
            <MenuItem value={5}>5 minutes</MenuItem>
            <MenuItem value={15}>15 minutes</MenuItem>
            <MenuItem value={30}>30 minutes</MenuItem>
          </Select>
        </Box>

        <Typography mt="10px" variant="body2">
          Pipeline runs every <b>{interval} minutes</b>
        </Typography>
      </Box>

      {/* MANUAL AGGREGATION */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Aggregation
        </Typography>

        <Typography mt="10px" variant="body2">
          Received Credentials from Agents: <b>{credentials.length}</b>
        </Typography>

        <Button
          sx={{ mt: "20px" }}
          variant="contained"
          color="success"
          onClick={createPresentationPipeline}
        >
          Create Aggregated Presentation
        </Button>
      </Box>

      {/* RECEIVED CREDENTIALS */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Received Agent Credentials
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Agent ID</TableCell>
              <TableCell>Credential Type</TableCell>
              <TableCell>Flexibility MW</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {credentials.map((c, i) => (
              <TableRow key={i}>
                <TableCell>{c.agent}</TableCell>
                <TableCell>{c.type}</TableCell>
                <TableCell>{c.mw}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* PIPELINE LOG */}
      <Box p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Presentation Pipeline Log
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Presentation ID</TableCell>
              <TableCell>Agents</TableCell>
              <TableCell>Total MW</TableCell>
              <TableCell>ZKP</TableCell>
              <TableCell>Presentation</TableCell>
              <TableCell>TSO Delivery</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row.time}</TableCell>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.agents}</TableCell>
                <TableCell>{row.totalMW}</TableCell>
                <TableCell>
                  <Chip label="CREATED" color="success" size="small" />
                </TableCell>
                <TableCell>
                  <Chip label="CREATED" color="success" size="small" />
                </TableCell>
                <TableCell>
                  <Chip label="SENT" color="success" size="small" />
                </TableCell>
                <TableCell sx={{ color: colors.greenAccent[400] }}>
                  {row.status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default Aggregator;
