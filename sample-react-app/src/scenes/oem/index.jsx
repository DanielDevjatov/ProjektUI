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
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import { useEffect, useState } from "react";

const OEM = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // --- Automation State ---
  const [autoMode, setAutoMode] = useState(false);
  const [interval, setInterval] = useState(15);

  // Credentials sent by OEM
  const [credentials, setCredentials] = useState([]);

  // Create & send credentials
  const sendCredentialsToAgent = () => {
    const now = new Date().toLocaleString();

    const newCredentials = [
      {
        id: Math.random().toString(36).substring(2, 10),
        type: "PreQualification-Credential",
        details: "Agent qualified for Redispatch market",
        timestamp: now,
      },
      {
        id: Math.random().toString(36).substring(2, 10),
        type: "Device-Specification-Credential",
        details: "Device specification & static asset data",
        timestamp: now,
      },
    ];

    setCredentials((prev) => [...newCredentials, ...prev]);
  };

  // Automation logic
  useEffect(() => {
    if (!autoMode) return;

    const timer = setInterval(() => {
      sendCredentialsToAgent();
    }, interval * 60 * 1000);

    return () => clearInterval(timer);
  }, [autoMode, interval]);

  return (
    <Box m="20px">
      <Header
        title="OEM"
        subtitle="Credential Issuance & Automation"
      />

      {/* AUTOMATION SECTION */}
      <Box
        mb="20px"
        p="20px"
        borderRadius="8px"
        bgcolor={colors.primary[400]}
      >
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
          label="Enable automatic credential sending"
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

        <Box mt="10px">
          <Typography variant="body2">
            Sending every <b>{interval} minutes</b>
          </Typography>
        </Box>
      </Box>

      {/* MANUAL SEND SECTION */}
      <Box
        mb="20px"
        p="20px"
        borderRadius="8px"
        bgcolor={colors.primary[400]}
      >
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Manual Credential Creation
        </Typography>

        <Typography mt="10px" variant="body2">
          Create and send credentials manually to the Agent.
        </Typography>

        <Button
          sx={{ mt: "20px" }}
          variant="contained"
          color="primary"
          onClick={sendCredentialsToAgent}
        >
          Send Credentials to Agent
        </Button>
      </Box>

      {/* SENT CREDENTIALS TABLE */}
      <Box p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Sent Credentials
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Credential ID</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {credentials.map((cred) => (
              <TableRow key={cred.id}>
                <TableCell>{cred.timestamp}</TableCell>
                <TableCell>{cred.id}</TableCell>
                <TableCell>{cred.type}</TableCell>
                <TableCell>{cred.details}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default OEM;
