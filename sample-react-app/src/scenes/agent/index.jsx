import {
  Box,
  Typography,
  useTheme,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import { useEffect, useState, useCallback } from "react";

const Agent = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // --- State ---
  const [autoMode, setAutoMode] = useState(false);
  const [interval, setInterval] = useState(15);

  const [form, setForm] = useState({
    type: "ConsentCredential",
    duration: "15m",
    scope: "Redispatch",
    target: "did:aggregator:001",
    assetId: "",
    maxFlex: "",
  });

  const [logs, setLogs] = useState([]);

  // --- Create + Send Credential ---
  const createAndSendCredential = useCallback(() => {
    const now = new Date().toLocaleString();
    const id = Math.random().toString(36).substring(2, 10);

    const credential = {
      timestamp: now,
      id,
      attributes: {
        assetId: form.assetId || "asset-default",
        maxFlex: form.maxFlex || Math.floor(Math.random() * 10) + 1,
        timestamp: now,
      },
    };

    // Step 1: Created
    setLogs((prev) => [
      {
        ...credential,
        status: "CREATED",
      },
      ...prev,
    ]);

    // Step 2: Automatically sent to Aggregator
    setTimeout(() => {
      setLogs((prev) =>
        prev.map((log) =>
          log.id === id
            ? { ...log, status: "SENT_TO_AGGREGATOR" }
            : log
        )
      );
    }, 500);
  }, []);

  // --- Automation Effect ---
  useEffect(() => {
    if (!autoMode) return;

    const timer = setInterval(() => {
      createAndSendCredential();
    }, interval * 60 * 1000);

    return () => clearInterval(timer);
  }, [autoMode, interval, createAndSendCredential]);

  return (
    <Box m="20px">
      <Header title="Agent" subtitle="Consent Credential Creation & Dispatch" />

      {/* MANUAL FORM */}
      <Box p="20px" mb="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Manual Credential Creation
        </Typography>

        <Box
          mt="15px"
          display="grid"
          gridTemplateColumns="repeat(2, 1fr)"
          gap="20px"
        >
          <TextField
            label="Asset ID"
            value={form.assetId}
            onChange={(e) =>
              setForm({ ...form, assetId: e.target.value })
            }
          />
          <TextField
            label="Max Flexibility (MW)"
            type="number"
            value={form.maxFlex}
            onChange={(e) =>
              setForm({ ...form, maxFlex: e.target.value })
            }
          />
        </Box>

        <Button
          sx={{ mt: "20px" }}
          variant="contained"
          color="success"
          onClick={createAndSendCredential}
        >
          Create & Send Credential
        </Button>
      </Box>

      {/* LOGS */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Credential Log
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Credential ID</TableCell>
              <TableCell>Attributes</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.map((log, i) => (
              <TableRow key={i}>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>{log.id}</TableCell>
                <TableCell>
                  <ul style={{ margin: 0, paddingLeft: "16px" }}>
                    <li><b>Asset-ID:</b> {log.attributes.assetId}</li>
                    <li><b>MaxFlex:</b> {log.attributes.maxFlex} MW</li>
                    <li><b>Timestamp:</b> {log.attributes.timestamp}</li>
                  </ul>
                </TableCell>
                <TableCell
                  sx={{
                    color:
                      log.status === "SENT_TO_AGGREGATOR"
                        ? colors.greenAccent[400]
                        : colors.blueAccent[300],
                  }}
                >
                  {log.status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* AUTOMATION */}
      <Box p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Automation
        </Typography>

        <FormControlLabel
          sx={{ mt: "10px" }}
          control={
            <Switch
              checked={autoMode}
              onChange={() => setAutoMode(!autoMode)}
            />
          }
          label="Enable automatic credential creation & dispatch"
        />

        <Box width="200px" mt="10px">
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
          Target Aggregator: <b>{form.target}</b>
        </Typography>
      </Box>
    </Box>
  );
};

export default Agent;
