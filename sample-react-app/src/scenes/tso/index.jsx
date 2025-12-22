import {
  Box,
  Typography,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Divider,
  Button,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import { useState } from "react";

const TSO = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // --- PreQualification Credentials ---
  const [preQualifications, setPreQualifications] = useState([]);

  const issuePreQualification = () => {
    setPreQualifications((prev) => [
      {
        timestamp: new Date().toLocaleString(),
        id: Math.random().toString(36).substring(2, 10),
        scope: "Redispatch",
        status: "ISSUED",
      },
      ...prev,
    ]);
  };

  // --- Presentations ---
  const [presentations] = useState([
    {
      timestamp: "2025-12-17 08:15",
      id: "pres001",
      status: "VERIFIED",
      agents: 10,
      totalMW: 50,
    },
    {
      timestamp: "2025-12-17 08:30",
      id: "pres002",
      status: "INVALID",
      agents: 8,
      totalMW: 35,
    },
  ]);

  // --- Redispatch Overview (Strategic) ---
  const redispatchSummary = [
    { label: "Last Week (provided)", mw: 350 },
    { label: "Next Day (available)", mw: 60 },
  ];

  const maxSummaryMW = Math.max(...redispatchSummary.map((r) => r.mw));

  // --- Redispatch Today (Operational) ---
  const redispatchToday = [
    { time: "00:00 – 06:00", mw: 15 },
    { time: "06:00 – 12:00", mw: 25 },
    { time: "12:00 – 18:00", mw: 40 },
    { time: "18:00 – 24:00", mw: 20 },
  ];

  const maxTodayMW = Math.max(...redispatchToday.map((r) => r.mw));

  // --- System Log ---
  const [systemLog] = useState([
    {
      timestamp: "2025-12-17 08:15",
      message: "Presentation pres001 received – ZKP successfully verified",
    },
    {
      timestamp: "2025-12-17 08:30",
      message: "Presentation pres002 rejected – ZKP validation failed",
    },
  ]);

  return (
    <Box m="20px">
      <Header
        title="TSO"
        subtitle="Verification, Redispatch Monitoring & System Log"
      />

      {/* PRE-QUALIFICATION */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          PreQualification Credentials
        </Typography>

        <Button
          sx={{ mt: "10px", mb: "10px" }}
          variant="contained"
          color="success"
          onClick={issuePreQualification}
        >
          Issue PreQualification Credential
        </Button>

        <Divider sx={{ mb: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Credential ID</TableCell>
              <TableCell>Scope</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {preQualifications.map((p, i) => (
              <TableRow key={i}>
                <TableCell>{p.timestamp}</TableCell>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.scope}</TableCell>
                <TableCell sx={{ color: colors.greenAccent[400] }}>
                  {p.status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* PRESENTATIONS */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Received Presentations
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Presentation ID</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Agents</TableCell>
              <TableCell>Total MW</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {presentations.map((p, i) => (
              <TableRow key={i}>
                <TableCell>{p.timestamp}</TableCell>
                <TableCell>{p.id}</TableCell>
                <TableCell
                  sx={{
                    color:
                      p.status === "VERIFIED"
                        ? colors.greenAccent[400]
                        : colors.redAccent[400],
                  }}
                >
                  {p.status}
                </TableCell>
                <TableCell>{p.agents}</TableCell>
                <TableCell>{p.totalMW}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* REDISPATCH SUMMARY */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Redispatch Potential – Overview
        </Typography>

        <Divider sx={{ my: "10px" }} />

        {redispatchSummary.map((r, i) => (
          <Box key={i} mb="16px">
            <Typography variant="body2">
              {r.label} — <b>{r.mw} MW</b>
            </Typography>
            <Box
              mt="4px"
              height="14px"
              borderRadius="6px"
              bgcolor={colors.greenAccent[500]}
              width={`${(r.mw / maxSummaryMW) * 100}%`}
            />
          </Box>
        ))}
      </Box>

      {/* REDISPATCH TODAY */}
      <Box mb="20px" p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          Redispatch Potential – Today
        </Typography>

        <Divider sx={{ my: "10px" }} />

        {redispatchToday.map((r, i) => (
          <Box key={i} mb="14px">
            <Typography variant="body2">
              {r.time} — <b>{r.mw} MW</b>
            </Typography>
            <Box
              mt="4px"
              height="12px"
              borderRadius="6px"
              bgcolor={colors.blueAccent[400]}
              width={`${(r.mw / maxTodayMW) * 100}%`}
            />
          </Box>
        ))}
      </Box>

      {/* SYSTEM LOG */}
      <Box p="20px" borderRadius="8px" bgcolor={colors.primary[400]}>
        <Typography variant="h5" color={colors.greenAccent[500]}>
          System Log
        </Typography>

        <Divider sx={{ my: "10px" }} />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Event</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {systemLog.map((log, i) => (
              <TableRow key={i}>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>{log.message}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default TSO;
