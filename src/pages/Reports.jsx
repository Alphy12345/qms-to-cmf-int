import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
} from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import FolderIcon from '@mui/icons-material/Folder';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { orderTableData, reportCategories } from '../data/demoData';

function FolderItem({ item }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <>
      <ListItem
        button
        onClick={() => setOpen(!open)}
        sx={{
          py: 0.5,
          borderRadius: '6px',
          mb: 0.5,
          '&:hover': { backgroundColor: '#f1f5f9' },
        }}
      >
        <ListItemIcon sx={{ minWidth: 32, color: '#f59e0b' }}>
          <FolderIcon sx={{ fontSize: 18 }} />
        </ListItemIcon>
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: '#334155',
          }}
        />
        {hasChildren && (
          open ? <ExpandMoreIcon sx={{ fontSize: 14, color: '#94a3b8' }} /> : <ChevronRightIcon sx={{ fontSize: 14, color: '#94a3b8' }} />
        )}
      </ListItem>
      {hasChildren && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 3 }}>
            {item.children.map((child) => (
              <FolderItem key={child.id} item={child} />
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
}

function Reports({ selectedOrder }) {
  const tableRow = selectedOrder ? orderTableData[selectedOrder] : null;

  const headSx = {
    fontWeight: 700,
    fontSize: '0.7rem',
    color: '#64748b',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderBottom: '2px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    py: 1.5,
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Consolidated Report Header */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          backgroundColor: '#fff',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b', mb: 0.5 }}>
                Consolidated Report
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box>
              <Typography sx={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 600, mb: 0.2 }}>
                PRODUCTION ORDER
              </Typography>
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                {tableRow?.order || '—'}
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box>
              <Typography sx={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 600, mb: 0.2 }}>
                PART NUMBER
              </Typography>
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                {tableRow?.productNumber || '—'}
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Operations</InputLabel>
              <Select defaultValue="OP10" label="Operations" sx={{ borderRadius: '8px' }}>
                <MenuItem value="OP10">OP 10</MenuItem>
                <MenuItem value="OP20">OP 20</MenuItem>
                <MenuItem value="OP30">OP 30</MenuItem>
                <MenuItem value="OP40">OP 40</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<PlayArrowIcon />}
              sx={{
                background: 'linear-gradient(135deg, #16a34a, #059669)',
                borderRadius: '10px',
                textTransform: 'none',
                fontWeight: 600,
                px: 2.5,
                boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #15803d, #047857)',
                },
              }}
            >
              Generate Report
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Report panels side by side */}
      <Box sx={{ display: 'flex', gap: 2 }}>
        {/* Report Categories */}
        <Paper
          elevation={0}
          sx={{
            flex: '0 0 240px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            backgroundColor: '#fff'
          }}
        >
          <Box
            sx={{
              px: 2,
              py: 1.5,
              borderBottom: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc',
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a' }}>
              Report Categories
            </Typography>
          </Box>
          <List dense sx={{ px: 1, py: 1 }}>
            {reportCategories.map((item) => (
              <FolderItem key={item.id} item={item} />
            ))}
          </List>
        </Paper>

        {/* Reports List */}
        <Paper
          elevation={0}
          sx={{
            flex: 1,
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            backgroundColor: '#fff'
          }}
        >
          <Box
            sx={{
              px: 2,
              py: 1.5,
              borderBottom: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc',
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a' }}>
              Reports List
            </Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Report Name', 'Part No.', 'Date', 'Version', 'Actions'].map((h) => (
                    <TableCell key={h} sx={headSx}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={5} sx={{ textAlign: 'center', py: 5 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                      <AssessmentIcon sx={{ fontSize: 36, color: '#cbd5e1' }} />
                      <Typography sx={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>
                        Your generated reports will be displayed here
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </Box>
  );
}

export default Reports;
