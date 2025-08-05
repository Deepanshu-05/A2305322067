// src/components/URLInputForm.js
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, IconButton, Typography } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { mockShortenAPI } from '../services/api';
import logger from '../utils/logger';

const URLInputForm = ({ onShorten }) => {
  const formik = useFormik({
    initialValues: {
      urls: [{ originalUrl: '', validity: 30, customShortcode: '' }],
    },
    validationSchema: Yup.object({
      urls: Yup.array().of(
        Yup.object({
          originalUrl: Yup.string().url('Invalid URL format').required('URL is required'),
          validity: Yup.number().integer('Must be an integer').min(1, 'Validity must be at least 1 minute'),
          customShortcode: Yup.string().matches(/^[a-zA-Z0-9]*$/, 'Alphanumeric characters only').max(10, 'Max 10 characters'),
        })
      ),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      logger('Form submission initiated.');
      try {
        const results = await mockShortenAPI(values.urls);
        onShorten(results);
        formik.resetForm();
      } catch (error) {
        logger(`Error during URL shortening: ${error.message}`, 'error');
        setErrors({ submit: error.message });
      }
      setSubmitting(false);
    },
  });

  const addURLField = () => {
    if (formik.values.urls.length < 5) {
      formik.setFieldValue('urls', [...formik.values.urls, { originalUrl: '', validity: 30, customShortcode: '' }]);
    }
  };

  const removeURLField = (index) => {
    const newUrls = formik.values.urls.filter((_, i) => i !== index);
    formik.setFieldValue('urls', newUrls);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      {formik.values.urls.map((url, index) => (
        <Box key={index} display="flex" alignItems="center" mb={2}>
          <TextField
            fullWidth
            label="Original URL"
            name={`urls[${index}].originalUrl`}
            value={url.originalUrl}
            onChange={formik.handleChange}
            error={formik.touched.urls?.[index]?.originalUrl && Boolean(formik.errors.urls?.[index]?.originalUrl)}
            helperText={formik.touched.urls?.[index]?.originalUrl && formik.errors.urls?.[index]?.originalUrl}
            sx={{ mr: 1 }}
          />
          <TextField
            label="Validity (mins)"
            name={`urls[${index}].validity`}
            type="number"
            value={url.validity}
            onChange={formik.handleChange}
            sx={{ width: '150px', mr: 1 }}
          />
          <TextField
            label="Custom Shortcode"
            name={`urls[${index}].customShortcode`}
            value={url.customShortcode}
            onChange={formik.handleChange}
            sx={{ width: '200px', mr: 1 }}
          />
          <IconButton onClick={() => removeURLField(index)} disabled={formik.values.urls.length === 1}>
            <RemoveCircleOutlineIcon />
          </IconButton>
        </Box>
      ))}
      <Box display="flex" justifyContent="space-between">
        <Button
          variant="outlined"
          onClick={addURLField}
          disabled={formik.values.urls.length >= 5}
          startIcon={<AddCircleOutlineIcon />}
        >
          Add URL
        </Button>
        <Button color="primary" variant="contained" type="submit" disabled={formik.isSubmitting}>
          Shorten
        </Button>
      </Box>
      {formik.errors.submit && (
        <Typography color="error" mt={2}>
          {formik.errors.submit}
        </Typography>
      )}
    </form>
  );
};

export default URLInputForm;
