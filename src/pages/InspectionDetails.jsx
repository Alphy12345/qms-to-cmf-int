import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { inspectionRows, orderTableData } from '../data/demoData';

function StatusChip({ status }) {
  const configs = {
    Approved: { bg: '#dcfce7', color: '#15803d', label: 'Approved' },
    Pending: { bg: '#fef9c3', color: '#a16207', label: 'Pending' },
  };
  const c = configs[status] || configs.Pending;
  return (
    <Chip
      label={c.label}
      size="small"
      sx={{
        backgroundColor: c.bg,
        color: c.color,
        fontWeight: 700,
        fontSize: '0.7rem',
        borderRadius: '6px',
        height: 22,
      }}
    />
  );
}

function InspectionDetails({ selectedOrder, selectedPart }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ title: '', message: '' });

  const handleOpenModal = (title, message) => {
    setModalData({ title, message });
    setModalOpen(true);
  };

  const handleCloseModal = () => setModalOpen(false);

  const cellSx = {
    fontSize: '0.78rem',
    py: 1.2,
    color: '#334155',
    borderBottom: '1px solid #f1f5f9',
  };
  const headSx = {
    fontWeight: 700,
    fontSize: '0.7rem',
    color: '#64748b',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderBottom: '2px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    py: 1.5,
    whiteSpace: 'nowrap',
  };

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', backgroundColor: '#fff' }}>
          <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
            Inspection Details
          </Typography>
        </Box>

        <Box sx={{ px: 2, pb: 2, pt: 1 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {[
                    'OP Number',
                    'Operation Description',
                    'FTP Status',
                    'Inspection Plan',
                    'Inspect',
                    'Required Qty',
                    'Completed Qty',
                    'Accepted Qty',
                    'Rejected Qty',
                    'Yield %',
                  ].map((h) => (
                    <TableCell key={h} sx={headSx}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {inspectionRows.map((row, index) => (
                  <TableRow
                    key={index}
                    hover
                    sx={{
                      backgroundColor: selectedPart === row.opNumber ? '#f0f9ff' : 'inherit',
                      transition: 'background-color 0.2s',
                    }}
                  >
                    <TableCell sx={{ ...cellSx, fontWeight: 700, color: '#0ea5e9' }}>
                      <Chip
                        label={row.opNumber}
                        size="small"
                        sx={{
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          backgroundColor: '#e0f2fe',
                          color: '#0369a1',
                          height: 20,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ ...cellSx, fontWeight: 600 }}>{row.description}</TableCell>
                    <TableCell sx={cellSx}>
                      <StatusChip status={row.ftpStatus} />
                    </TableCell>
                    <TableCell sx={cellSx}>
                      {row.ftpStatus === 'Approved' ? (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<VisibilityIcon sx={{ fontSize: 14 }} />}
                          onClick={() => handleOpenModal('View Plan', 'You will be able to view the plan that you have created and annotated in the QMS software here.')}
                          sx={{
                            fontSize: '0.65rem',
                            textTransform: 'none',
                            borderRadius: '20px',
                            fontWeight: 600,
                            py: 0.3,
                          }}
                        >
                          View Plan
                        </Button>
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<AddCircleOutlineIcon sx={{ fontSize: 14 }} />}
                          onClick={() => handleOpenModal('Create Plan', 'Upon clicking this you will be directed to the QMS software where you will create a plan and add the drawings and annotate.')}
                          sx={{
                            fontSize: '0.65rem',
                            textTransform: 'none',
                            borderRadius: '20px',
                            fontWeight: 600,
                            py: 0.3,
                          }}
                        >
                          Create Plan
                        </Button>
                      )}
                    </TableCell>
                    <TableCell sx={cellSx}>
                      {row.ftpStatus === 'Approved' ? (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<VisibilityIcon sx={{ fontSize: 14 }} />}
                          onClick={() => handleOpenModal('View Data', 'Upon clicking this you can see the data that you have measured and confirmed.')}
                          sx={{
                            fontSize: '0.65rem',
                            textTransform: 'none',
                            borderRadius: '20px',
                            fontWeight: 600,
                            py: 0.3,
                            color: '#0ea5e9',
                            borderColor: '#0ea5e9',
                          }}
                        >
                          View Data
                        </Button>
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          disabled={false}
                          startIcon={<VisibilityIcon sx={{ fontSize: 14 }} />}
                          onClick={() => handleOpenModal('Inspect', 'Upon clicking this you will be directed to the QMS software inspection stage where you will annotate the parts you want and start the measurements and upon clicking confirm you will be able to view the data that you have measured.')}
                          sx={{
                            fontSize: '0.65rem',
                            textTransform: 'none',
                            borderRadius: '20px',
                            fontWeight: 600,
                            py: 0.3,
                            color: '#94a3b8',
                            borderColor: '#e2e8f0',
                            '&:hover': { borderColor: '#cbd5e1', backgroundColor: '#f8fafc' },
                          }}
                        >
                          Inspect
                        </Button>
                      )}
                    </TableCell>
                    <TableCell sx={{ ...cellSx, fontWeight: 700, textAlign: 'center' }}>
                      {row.requiredQty}
                    </TableCell>
                    <TableCell sx={{ ...cellSx, textAlign: 'center' }}>{row.completedQty}</TableCell>
                    <TableCell sx={{ ...cellSx, textAlign: 'center' }}>{row.acceptedQty}</TableCell>
                    <TableCell sx={{ ...cellSx, textAlign: 'center' }}>{row.rejectedQty}</TableCell>
                    <TableCell sx={{ ...cellSx, fontWeight: 600, textAlign: 'center' }}>
                      {row.yieldPct}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Paper>

      {/* Info Modal */}
      <Dialog
        open={modalOpen}
        onClose={handleCloseModal}
        PaperProps={{
          sx: { borderRadius: '12px', p: 1, maxWidth: 400 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>{modalData.title}</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>
            {modalData.message}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={handleCloseModal}
            variant="contained"
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: '8px',
              px: 3,
            }}
          >
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default InspectionDetails;
