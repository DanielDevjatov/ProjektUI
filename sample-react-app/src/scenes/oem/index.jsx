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

  // OEM-issued credentials (NO PreQualification!)
  const [deviceCredentials, setDeviceCredentials] = useState([]);

  /**
   * OEM is ONLY allowed to issue device specification credentials.
   * PreQualification credentials are NOT created by the OEM.
   */
  const sendDeviceCredentialToAgent = () => {
    const now = new Date().toLocaleString();

    const newCredential = {
      id: Math.random().toString(36).substring(2, 10),
      type: "Device-Specification-Credential",
      details:
        "Static device specifications, asset master data and technical capabilities",
      timestamp: now,
      issuer: "OEM",
    };

    setDeviceCredentials((prev) => [newCredential, ...prev]);
  };

  // --- Automation logic (Device Credentials only) ---
  useEffect(() => {
    if (!autoMode) return;

    const timer = setInterval(() => {
      sendDeviceCredentialToAgent();
    }, interval * 60 * 1000);

    return () => clearInterval(timer);
  }, [autoMode, interval]);

  return (
    <Box m="20px">
      <Header
        title="OEM"
        subtitle="Device Specification Credential Issuance (No PreQualification)"
      />

      {/* MANUAL CREATION */}
      <Box
        mb="20px"
        p="20px"
        borderRadius="8px"
        bgcolor={colors.primary[400]}
      >
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Manual Device Credential Creation
        </Typography>

        <Typography mt="10px" variant="body2">
          The OEM can only issue <b>device specification credentials</b>.
          <br />
          <b>PreQualification credentials are explicitly not created by the OEM.</b>
        </Typography>

        <Button
          sx={{ mt: "20px" }}
          variant="contained"
          color="primary"
          onClick={sendDeviceCredentialToAgent}
        >
          Send Device Specification Credential
        </Button>
      </Box>

      {/* SENT CREDENTIALS */}
      <Box
        mb="20px"
        p="20px"
        borderRadius="8px"
        bgcolor={colors.primary[400]}
      >
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Issued Device Credentials
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Credential ID</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Details</TableCell>
              <TableCell>Issuer</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {deviceCredentials.map((cred) => (
              <TableRow key={cred.id}>
                <TableCell>{cred.timestamp}</TableCell>
                <TableCell>{cred.id}</TableCell>
                <TableCell>{cred.type}</TableCell>
                <TableCell>{cred.details}</TableCell>
                <TableCell>{cred.issuer}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* AUTOMATION */}
      <Box p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]} mb="10px">
          Automation (Device Credentials Only)
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={autoMode}
              onChange={() => setAutoMode(!autoMode)}
            />
          }
          label="Enable automatic device credential issuance"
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
            Issuing device credentials every <b>{interval} minutes</b>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default OEM;
