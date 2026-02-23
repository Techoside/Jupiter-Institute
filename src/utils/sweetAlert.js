import Swal from 'sweetalert2';

// Custom theme configuration
const customSwalConfig = {
  customClass: {
    confirmButton: 'btn btn-primary',
    cancelButton: 'btn btn-secondary'
  },
  buttonsStyling: false
};

// Success alert
export const showSuccess = (message, title = 'Success!') => {
  return Swal.fire({
    ...customSwalConfig,
    title,
    text: message,
    icon: 'success',
    confirmButtonText: 'OK',
    timer: 3000,
    timerProgressBar: true,
    showConfirmButton: true
  });
};

// Error alert
export const showError = (message, title = 'Error!') => {
  return Swal.fire({
    ...customSwalConfig,
    title,
    text: message,
    icon: 'error',
    confirmButtonText: 'OK'
  });
};

// Warning alert
export const showWarning = (message, title = 'Warning!') => {
  return Swal.fire({
    ...customSwalConfig,
    title,
    text: message,
    icon: 'warning',
    confirmButtonText: 'OK'
  });
};

// Info alert
export const showInfo = (message, title = 'Information') => {
  return Swal.fire({
    ...customSwalConfig,
    title,
    text: message,
    icon: 'info',
    confirmButtonText: 'OK'
  });
};

// Confirmation dialog
export const showConfirmation = (
  message, 
  title = 'Are you sure?',
  confirmButtonText = 'Yes',
  cancelButtonText = 'No'
) => {
  return Swal.fire({
    ...customSwalConfig,
    title,
    text: message,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    reverseButtons: true
  });
};

// Loading alert
export const showLoading = (message = 'Please wait...', title = 'Processing') => {
  return Swal.fire({
    title,
    text: message,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
};

// Close loading alert
export const closeLoading = () => {
  Swal.close();
};

// Toast notifications
export const showToast = (message, icon = 'success') => {
  const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
  });

  return Toast.fire({
    icon,
    title: message
  });
};

// Delete confirmation (specialized)
export const showDeleteConfirmation = (itemType = 'item') => {
  return Swal.fire({
    ...customSwalConfig,
    title: `Delete ${itemType}?`,
    text: `Are you sure you want to delete this ${itemType}? This action cannot be undone.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#d33',
    reverseButtons: true
  });
};

export default {
  showSuccess,
  showError,
  showWarning,
  showInfo,
  showConfirmation,
  showLoading,
  closeLoading,
  showToast,
  showDeleteConfirmation
};