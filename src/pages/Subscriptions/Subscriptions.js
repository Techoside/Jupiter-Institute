import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "./Subscriptions_new.css";

function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const stats = {
    totalSubscriptions: pagination?.total || 0,
    activeSubscriptions: subscriptions.filter(sub => sub.status === 'active').length,
    totalRevenue: subscriptions.reduce((sum, sub) => {
      // Only count revenue if payment_id exists
      if (sub.razorpay_payment_id && sub.razorpay_payment_id.trim() !== '') {
        return sum + (sub.amount || 0);
      }
      return sum;
    }, 0),
    currentPageItems: subscriptions.length,
  };

  // Fetch subscriptions from API
  const fetchSubscriptions = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      
      if (!token) {
        throw new Error('Authentication token not found');
      }

      const response = await fetch(`https://api.jupiterinstitution.com/api/fetch-subscriptions?page=${page}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        setSubscriptions(result.data.data || []);
        setPagination(result.data);
        setCurrentPage(result.data.current_page);
        setTotalPages(result.data.last_page);
      } else {
        throw new Error('Failed to fetch subscriptions');
      }
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      setError(error.message);
      Swal.fire({
        title: "Error",
        text: `Failed to fetch subscriptions: ${error.message}`,
        icon: "error",
        confirmButtonColor: "#667eea",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  // Handle pagination
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setCurrentPage(page);
      fetchSubscriptions(page);
    }
  };

  // Handle search and filter
  const filteredSubscriptions = subscriptions.filter(subscription => {
    const matchesSearch = searchTerm === "" || 
      subscription.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscription.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscription.user.contact_number.includes(searchTerm) ||
      subscription.razorpay_payment_id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || subscription.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Format date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      timeZone: 'Asia/Kolkata'
    };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  // Get status badge class
  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'expired':
        return 'status-expired';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  };

  // Handle refresh
  const handleRefresh = () => {
    fetchSubscriptions(currentPage);
  };

  // Handle view details
  const handleViewDetails = (subscription) => {
    Swal.fire({
      title: "Subscription Details",
      html: `
        <div style="text-align: left; max-height: 500px; overflow-y: auto; color: #2d3748;">
          <div style="margin-bottom: 20px; padding: 15px; background: #f8f9ff; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 5px;">User Information</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Name:</strong> ${subscription.user.name}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Email:</strong> ${subscription.user.email}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Phone:</strong> ${subscription.user.contact_number}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Course:</strong> ${subscription.user.course}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">City:</strong> ${subscription.user.city}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">State:</strong> ${subscription.user.state}</div>
            </div>
          </div>
          
          <div style="margin-bottom: 20px; padding: 15px; background: #f0fff4; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #38a169; border-bottom: 2px solid #38a169; padding-bottom: 5px;">Subscription Details</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
              <div style="color: #2d3748;"><strong style="color: #4a5568;">ID:</strong> ${subscription.id}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Status:</strong> 
                <span style="padding: 2px 8px; border-radius: 12px; font-size: 12px; background: ${subscription.status === 'active' ? '#c6f6d5; color: #22543d' : subscription.status === 'expired' ? '#fed7d7; color: #742a2a' : '#e2e8f0; color: #4a5568'};">
                  ${subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                </span>
              </div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Amount:</strong> ₹${subscription.amount}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Validity:</strong> ${subscription.validity_days} days</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Start Date:</strong> ${formatDate(subscription.starts_at)}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Expiry Date:</strong> ${formatDate(subscription.expires_at)}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Is Renewal:</strong> ${subscription.is_renewal ? 'Yes' : 'No'}</div>
            </div>
          </div>
          
          <div style="margin-bottom: 20px; padding: 15px; background: #e6fffa; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #319795; border-bottom: 2px solid #319795; padding-bottom: 5px;">Course Plan Details</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Plan Name:</strong> ${subscription.course_plan?.plan_name || 'N/A'}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Plan Amount:</strong> ₹${subscription.course_plan?.plan_amount || 'N/A'}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Discount:</strong> ₹${subscription.course_plan?.plan_discount || 'N/A'}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Duration:</strong> ${subscription.course_plan?.plan_duration || 'N/A'} months</div>
              <div style="grid-column: span 2; color: #2d3748;"><strong style="color: #4a5568;">Description:</strong> ${subscription.course_plan?.plan_description || 'N/A'}</div>
            </div>
          </div>
          
          <div style="margin-bottom: 20px; padding: 15px; background: #fff5f5; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #e53e3e; border-bottom: 2px solid #e53e3e; padding-bottom: 5px;">Payment Information</h4>
            <div style="margin-top: 10px;">
              <div style="margin-bottom: 8px; color: #2d3748;"><strong style="color: #4a5568;">Razorpay Payment ID:</strong></div>
              <div style="background: #f7fafc; padding: 8px; border-radius: 4px; font-family: monospace; word-break: break-all; color: #2d3748; margin-bottom: 12px;">
                ${subscription.razorpay_payment_id}
              </div>
              <div style="margin-bottom: 8px; color: #2d3748;"><strong style="color: #4a5568;">Razorpay Order ID:</strong></div>
              <div style="background: #f7fafc; padding: 8px; border-radius: 4px; font-family: monospace; word-break: break-all; color: #2d3748; margin-bottom: 12px;">
                ${subscription.razorpay_order_id}
              </div>
              <div style="margin-bottom: 8px; color: #2d3748;"><strong style="color: #4a5568;">Payment Signature:</strong></div>
              <div style="background: #f7fafc; padding: 8px; border-radius: 4px; font-family: monospace; word-break: break-all; color: #2d3748; font-size: 11px;">
                ${subscription.razorpay_signature}
              </div>
            </div>
          </div>
          
          <div style="margin-bottom: 20px; padding: 15px; background: #fffaf0; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #d69e2e; border-bottom: 2px solid #d69e2e; padding-bottom: 5px;">Additional Information</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Created:</strong> ${subscription.created_at ? formatDate(subscription.created_at) : 'N/A'}</div>
              <div style="color: #2d3748;"><strong style="color: #4a5568;">Updated:</strong> ${subscription.updated_at ? formatDate(subscription.updated_at) : 'N/A'}</div>
            </div>
          </div>
        </div>
      `,
      width: 700,
      confirmButtonText: "Close",
      confirmButtonColor: "#667eea",
      showClass: {
        popup: 'animate__animated animate__fadeInUp'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutDown'
      }
    });
  };

  return (
    <div className="subscriptions-page">
      {/* Header Section */}
      <div className="page-header">
        <div className="header-content">
          <div className="header-text">
            <h2>Subscriptions Management</h2>
            <p>Track and manage user subscriptions</p>
          </div>
          <button 
            className="btn-refresh"
            style={{marginLeft:'40px;'}} 
            onClick={handleRefresh}
            disabled={loading}
          >
            <i className={`bi ${loading ? 'bi-arrow-clockwise spin' : 'bi-arrow-clockwise'}`}></i>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">
            <i className="bi bi-collection"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.totalSubscriptions}</h3>
            <p>Total Subscriptions</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active">
            <i className="bi bi-check-circle"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.activeSubscriptions}</h3>
            <p>Active Subscriptions</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon revenue">
            <i className="bi bi-currency-rupee"></i>
          </div>
          <div className="stat-content">
            <h3>₹{stats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon current">
            <i className="bi bi-file-earmark-text"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.currentPageItems}</h3>
            <p>Current Page</p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Search by name, email, phone, or payment ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading subscriptions...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="error-state">
          <i className="bi bi-exclamation-triangle"></i>
          <h3>Error Loading Subscriptions</h3>
          <p>{error}</p>
          <button className="btn-retry" onClick={handleRefresh}>
            <i className="bi bi-arrow-clockwise"></i>
            Try Again
          </button>
        </div>
      )}

      {/* Subscriptions Grid */}
      {!loading && !error && (
        <>
          {filteredSubscriptions.length > 0 ? (
            <div className="subscriptions-grid">
              {filteredSubscriptions.map((subscription) => (
                <div key={subscription.id} className="subscription-card">
                  <div className="card-header">
                    <div className="user-info">
                      <div className="user-avatar">
                        {subscription.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-details">
                        <h4>{subscription.user.name}</h4>
                        <p>{subscription.user.email}</p>
                      </div>
                    </div>
                    <div className={`status-badge ${getStatusBadge(subscription.status)}`}>
                      {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="info-grid">
                      <div className="info-item">
                        <i className="bi bi-telephone"></i>
                        <div>
                          <span className="label">Phone</span>
                          <span className="value">{subscription.user.contact_number}</span>
                        </div>
                      </div>
                      <div className="info-item">
                        <i className="bi bi-book"></i>
                        <div>
                          <span className="label">Plan</span>
                          <span className="value">{subscription.course_plan?.plan_name || subscription.user.course}</span>
                        </div>
                      </div>
                      <div className="info-item">
                        <i className="bi bi-geo-alt"></i>
                        <div>
                          <span className="label">Location</span>
                          <span className="value">{subscription.user.city}, {subscription.user.state}</span>
                        </div>
                      </div>
                      <div className="info-item">
                        <i className="bi bi-currency-rupee"></i>
                        <div>
                          <span className="label">Paid Amount</span>
                          <span className="value amount">₹{subscription.amount}</span>
                          {subscription.course_plan?.plan_amount && parseFloat(subscription.course_plan.plan_amount) !== subscription.amount && (
                            <small style={{display: 'block', color: '#718096', fontSize: '11px'}}>Plan: ₹{subscription.course_plan.plan_amount}</small>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="dates-section">
                      <div className="date-item">
                        <i className="bi bi-calendar-check"></i>
                        <div>
                          <span className="label">Start Date</span>
                          <span className="value">{formatDate(subscription.starts_at)}</span>
                        </div>
                      </div>
                      <div className="date-item">
                        <i className="bi bi-calendar-x"></i>
                        <div>
                          <span className="label">Expires</span>
                          <span className="value">{formatDate(subscription.expires_at)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="payment-info">
                      <div className="payment-item">
                        <i className="bi bi-credit-card"></i>
                        <div>
                          <span className="label">Payment ID</span>
                          <span className="value payment-id">{subscription.razorpay_payment_id}</span>
                        </div>
                      </div>
                      <div className="validity-badge">
                        <i className="bi bi-clock"></i>
                        {subscription.validity_days} days validity
                      </div>
                    </div>

                    <div className="card-actions">
                      <button 
                        className="btn-view-details"
                        onClick={() => handleViewDetails(subscription)}
                        title="View full details"
                      >
                        <i className="bi bi-eye"></i>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#cbd5e0" }}></i>
              <h3>No Subscriptions Found</h3>
              <p>
                {searchTerm || statusFilter !== "all" 
                  ? "Try adjusting your search or filters" 
                  : "No subscriptions available at the moment"
                }
              </p>
            </div>
          )}

          {/* Pagination */}
          {pagination && totalPages > 1 && (
            <div className="pagination-section">
              <div className="pagination-info">
                <span>
                  Showing {pagination.from} to {pagination.to} of {pagination.total} results
                </span>
              </div>
              <div className="pagination-controls">
                <button
                  className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`}
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <i className="bi bi-chevron-left"></i>
                  Previous
                </button>

                <div className="page-numbers">
                  {[...Array(Math.min(5, totalPages))].map((_, index) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = index + 1;
                    } else if (currentPage <= 3) {
                      pageNum = index + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + index;
                    } else {
                      pageNum = currentPage - 2 + index;
                    }

                    return (
                      <button
                        key={pageNum}
                        className={`page-number ${currentPage === pageNum ? 'active' : ''}`}
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Subscriptions;
