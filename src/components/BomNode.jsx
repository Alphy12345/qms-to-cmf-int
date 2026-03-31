import React, { useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  Collapse,
  IconButton,
  Tooltip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ShareIcon from '@mui/icons-material/Share';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const typeConfig = {
  PRODUCT: { color: '#6b21a8', bg: '#f3e8ff', label: 'PRODUCT' },
  ASSEMBLY: { color: '#1d4ed8', bg: '#dbeafe', label: 'ASSEMBLY' },
  'IN-HOUSE': { color: '#15803d', bg: '#dcfce7', label: 'IN-HOUSE' },
};

function BomNode({ node, depth = 0, selectedPart, onSelectPart }) {
  const [open, setOpen] = useState(depth === 0);
  const hasChildren = node.children && node.children.length > 0;
  const cfg = typeConfig[node.type] || typeConfig['IN-HOUSE'];
  const isSelected = selectedPart === node.id;
  const isInHouse = node.type === 'IN-HOUSE';

  return (
    <Box>
      <Box
        onClick={() => {
          onSelectPart(node.id);
          if (hasChildren) setOpen((o) => !o);
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          pl: depth * 2 + 1,
          pr: 1,
          py: 0.6,
          cursor: 'pointer',
          borderRadius: '6px',
          mx: 0.5,
          mb: 0.2,
          backgroundColor: isSelected ? '#e0f2fe' : 'transparent',
          borderLeft: isSelected ? '3px solid #0ea5e9' : '3px solid transparent',
          transition: 'background-color 0.15s ease',
          '&:hover': {
            backgroundColor: isSelected ? '#e0f2fe' : '#f8fafc',
          },
        }}
      >
        {/* Expand icon */}
        <Box sx={{ width: 18, flexShrink: 0, color: '#94a3b8' }}>
          {hasChildren ? (
            open ? (
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            ) : (
              <ChevronRightIcon sx={{ fontSize: 16 }} />
            )
          ) : null}
        </Box>

        {/* Type badge */}
        <Chip
          label={cfg.label}
          size="small"
          sx={{
            fontSize: '0.6rem',
            fontWeight: 700,
            height: 18,
            backgroundColor: cfg.bg,
            color: cfg.color,
            borderRadius: '4px',
            '& .MuiChip-label': { px: 0.7 },
            flexShrink: 0,
          }}
        />

        {/* Label */}
        <Typography
          variant="caption"
          sx={{
            flex: 1,
            fontWeight: isSelected ? 600 : 400,
            fontSize: '0.72rem',
            color: isSelected ? '#0369a1' : '#334155',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {node.label}
        </Typography>

        {/* Selection arrow */}
        {isSelected && (
          <ArrowForwardIcon sx={{ fontSize: 13, color: '#0ea5e9', ml: 0.5, flexShrink: 0 }} />
        )}

        {/* Action icons */}
        {!isInHouse ? (
          <Box sx={{ display: 'flex', gap: 0.2, flexShrink: 0 }}>
            <Tooltip title="Share">
              <IconButton
                size="small"
                onClick={(e) => e.stopPropagation()}
                sx={{ p: 0.3, color: '#94a3b8', '&:hover': { color: '#3b82f6' } }}
              >
                <ShareIcon sx={{ fontSize: 12 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={(e) => e.stopPropagation()}
                sx={{ p: 0.3, color: '#94a3b8', '&:hover': { color: '#f59e0b' } }}
              >
                <EditIcon sx={{ fontSize: 12 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={(e) => e.stopPropagation()}
                sx={{ p: 0.3, color: '#94a3b8', '&:hover': { color: '#ef4444' } }}
              >
                <DeleteIcon sx={{ fontSize: 12 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Document">
              <IconButton
                size="small"
                onClick={(e) => e.stopPropagation()}
                sx={{ p: 0.3, color: '#94a3b8', '&:hover': { color: '#8b5cf6' } }}
              >
                <DescriptionIcon sx={{ fontSize: 12 }} />
              </IconButton>
            </Tooltip>
          </Box>
        ) : (
          <Typography
            variant="caption"
            sx={{ fontSize: '0.65rem', color: '#94a3b8', flexShrink: 0 }}
          >
            N/A
          </Typography>
        )}
      </Box>

      {hasChildren && (
        <Collapse in={open} timeout="auto">
          {node.children.map((child) => (
            <BomNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedPart={selectedPart}
              onSelectPart={onSelectPart}
            />
          ))}
        </Collapse>
      )}
    </Box>
  );
}

export default BomNode;
