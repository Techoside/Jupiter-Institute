import React, { useState, useEffect } from "react";
import "./Users.css";
import { apiRequest } from "../../utils/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 10,
    total: 0,
    last_page: 1,
    has_more: false,
  });
  
  // Modal state for subscription details
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [selectedUserSubscriptions, setSelectedUserSubscriptions] = useState(null);
  const [viewDetailSubscription, setViewDetailSubscription] = useState(null);
  
  // Modal state for user details
  const [showUserDetailsModal, setShowUserDetailsModal] = useState(false);
  const [selectedUserDetails, setSelectedUserDetails] = useState(null);

  // Fetch users from API
  const fetchUsers = async (page = 1, search = "", perPageCount = 10) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      params.append('page', page.toString());
      params.append('per_page', perPageCount.toString());

      const response = await apiRequest(`/users?${params.toString()}`);
      
      if (response && response.success) {
        setUsers(response.data || []);
        setPagination(response.pagination || {
          current_page: 1,
          per_page: 10,
          total: 0,
          last_page: 1,
          has_more: false,
        });
      } else {
        setError(response?.message || 'Failed to fetch users');
        setUsers([]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Failed to fetch users. Please try again.');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Refresh users
  const refreshUsers = () => {
    fetchUsers(currentPage, searchTerm, perPage);
  };

  // Initial load
  useEffect(() => {
    fetchUsers(currentPage, searchTerm, perPage);
  }, []);

  // Handle search with debounce
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setCurrentPage(1); // Reset to first page on search
      fetchUsers(1, searchTerm, perPage);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, perPage]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchUsers(page, searchTerm, perPage);
  };

  // Handle per page change
  const handlePerPageChange = (newPerPage) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
    fetchUsers(1, searchTerm, newPerPage);
  };
  
  // Handle subscription modal
  const handleViewSubscriptions = (user) => {
    setSelectedUserSubscriptions({
      user: user,
      subscriptions: user.subscriptions || []
    });
    setShowSubscriptionModal(true);
  };
  
  const closeSubscriptionModal = () => {
    setShowSubscriptionModal(false);
    setSelectedUserSubscriptions(null);
    setViewDetailSubscription(null);
  };
  
  const handleViewSubscriptionDetails = (subscription) => {
    setViewDetailSubscription(subscription);
  };
  
  const closeDetailView = () => {
    setViewDetailSubscription(null);
  };
  
  // Handle user details modal
  const handleViewUserDetails = (user) => {
    setSelectedUserDetails(user);
    setShowUserDetailsModal(true);
  };
  
  const closeUserDetailsModal = () => {
    setShowUserDetailsModal(false);
    setSelectedUserDetails(null);
  };

  // Filter users by subscription and role locally
  const filteredUsers = users.filter((user) => {
    const matchesRole =
      roleFilter === "all" ||
      (roleFilter === "premium" && (user.is_subscribed === 1 || user.subscriptions?.length > 0)) ||
      (roleFilter === "free" && (user.is_subscribed === 0 && (!user.subscriptions || user.subscriptions.length === 0))) ||
      (roleFilter === "admin" && user.role === "admin");
    return matchesRole;
  });

  const stats = {
    total: pagination.total,
    premium: users.filter((u) => u.is_subscribed === 1 || (u.subscriptions && u.subscriptions.length > 0)).length,
    free: users.filter((u) => u.is_subscribed === 0 && (!u.subscriptions || u.subscriptions.length === 0)).length,
    active: users.filter((u) => u.subscriptions && u.subscriptions.some(sub => sub.status === "active")).length,
  };

  return (
    <div className="users-page">
      <div className="page-header">
        <div>
          <h2>User Management</h2>
          <p>Manage registered users and their details</p>
        </div>
        <button 
          className="refresh-btn" 
          onClick={refreshUsers}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise"></i>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="error-banner">
          <i className="bi bi-exclamation-triangle"></i>
          <span>{error}</span>
          <button onClick={() => setError(null)}><i className="fas fa-times"></i></button>
        </div>
      )}

      <div className="users-stats">
        <div className="stat-card-user">
          <div
            className="stat-icon-user"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <i className="bi bi-people"></i>
          </div>
          <div>
            <h3>{stats.total}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card-user">
          <div
            className="stat-icon-user"
            style={{
              background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            }}
          >
            <i className="fas fa-gem"></i>
          </div>
          <div>
            <h3>{stats.premium}</h3>
            <p>Premium Users</p>
          </div>
        </div>

        <div className="stat-card-user">
          <div
            className="stat-icon-user"
            style={{
              background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            }}
          >
            <i className="fas fa-gift"></i>
          </div>
          <div>
            <h3>{stats.free}</h3>
            <p>Free Users</p>
          </div>
        </div>

        <div className="stat-card-user">
          <div
            className="stat-icon-user"
            style={{
              background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
            }}
          >
            <i className="fas fa-check"></i>
          </div>
          <div>
            <h3>{stats.active}</h3>
            <p>Active Users</p>
          </div>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {loading && <div className="search-loading">Searching...</div>}
        </div>

        <div className="filter-controls">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${roleFilter === "all" ? "active" : ""}`}
              onClick={() => setRoleFilter("all")}
            >
              All Users
            </button>
            <button
              className={`filter-btn ${roleFilter === "premium" ? "active" : ""}`}
              onClick={() => setRoleFilter("premium")}
            >
              Premium
            </button>
            <button
              className={`filter-btn ${roleFilter === "free" ? "active" : ""}`}
              onClick={() => setRoleFilter("free")}
            >
              Free
            </button>
            <button
              className={`filter-btn ${roleFilter === "admin" ? "active" : ""}`}
              onClick={() => setRoleFilter("admin")}
            >
              Admin
            </button>
          </div>

          <div className="per-page-selector">
            <label>Show:</label>
            <select 
              value={perPage} 
              onChange={(e) => handlePerPageChange(Number(e.target.value))}
              className="per-page-select"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>per page</span>
          </div>
        </div>
      </div>

      <div className="users-table-container">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>User</th>
                <th>Contact</th>
                <th>Course</th>
                <th>Location</th>
                <th>Role</th>
                <th>Subscription</th>
                <th>Tests</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => {
                const hasActiveSubscription = user.subscriptions && user.subscriptions.some(sub => sub.status === "active");
                const isPremium = user.is_subscribed === 1 || hasActiveSubscription;
                const formattedDate = user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A';
                const serialNumber = (pagination.current_page - 1) * pagination.per_page + index + 1;
                
                return (
                  <tr key={user.id}>
                    <td>
                      <strong>{serialNumber}</strong>
                    </td>
                    <td>
                      <div className="user-info">
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                        {user.email_verified_at && <span className="verified-badge"><i className="fas fa-check-circle"></i></span>}
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <strong>{user.contact_number}</strong>
                        <small>Joined: {formattedDate}</small>
                      </div>
                    </td>
                    <td>
                      <span className={`course-badge ${user.course?.toLowerCase() || 'none'}`}>
                        {user.course || 'Not Selected'}
                      </span>
                    </td>
                    <td>
                      <div className="location-info">
                        {user.city && user.state ? (
                          <>
                            <strong>{user.city}</strong>
                            <small>{user.state}</small>
                          </>
                        ) : (
                          <span className="no-location">Not provided</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role === 'admin' ? <><i className="fas fa-crown"></i> Admin</> : <><i className="fas fa-user"></i> User</>}
                      </span>
                    </td>
                    <td>
                      <div className="subscription-info">
                        <span className={`subscription-badge ${isPremium ? 'premium' : 'free'}`}>
                          {isPremium ? <><i className="fas fa-gem"></i> Premium</> : <><i className="fas fa-gift"></i> Free</>}
                        </span>
                        {hasActiveSubscription && (
                          <small className="subscription-details">
                            {user.subscriptions.filter(sub => sub.status === 'active').length} active
                          </small>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="attempts-count">
                        {user.test_attempts_count || 0}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-action btn-view" 
                          title="View Details"
                          onClick={() => handleViewUserDetails(user)}
                        >
                          <i className="fas fa-eye"></i>
                          <span className="btn-text">View</span>
                        </button>
                        <button className="btn-action btn-edit" title="Edit User">
                          <i className="fas fa-edit"></i>
                          <span className="btn-text">Edit</span>
                        </button>
                        {user.subscriptions && user.subscriptions.length > 0 && (
                          <button 
                            className="btn-action btn-subscription" 
                            title="View Subscriptions"
                            onClick={() => handleViewSubscriptions(user)}
                          >
                            <i className="fas fa-gem"></i>
                            <span className="btn-text">Subscription</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Subscription Modal */}
      {showSubscriptionModal && selectedUserSubscriptions && (
        <div className="modal-overlay" onClick={closeSubscriptionModal}>
          <div className="modal-content subscription-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <i className="fas fa-gem"></i>
                {selectedUserSubscriptions.user.name}'s Subscriptions
              </h3>
              <button className="modal-close" onClick={closeSubscriptionModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="user-info-modal">
                <div className="user-details">
                  <p><strong>Email:</strong> {selectedUserSubscriptions.user.email}</p>
                  <p><strong>Phone:</strong> {selectedUserSubscriptions.user.contact_number}</p>
                  <p><strong>Course:</strong> {selectedUserSubscriptions.user.course || 'Not Selected'}</p>
                </div>
              </div>
              
              <div className="subscriptions-list">
                {selectedUserSubscriptions.subscriptions.length > 0 ? (
                  <>
                    <div className="subscriptions-table">
                      <div className="table-header">
                        <div className="header-cell">Plan</div>
                        <div className="header-cell">Status</div>
                        <div className="header-cell">Duration</div>
                        <div className="header-cell">Amount</div>
                        <div className="header-cell">Actions</div>
                      </div>
                      {selectedUserSubscriptions.subscriptions.map((subscription) => {
                        const startDate = subscription.starts_at ? new Date(subscription.starts_at).toLocaleDateString() : 'N/A';
                        const endDate = subscription.expires_at ? new Date(subscription.expires_at).toLocaleDateString() : 'N/A';
                        
                        return (
                          <div key={subscription.id} className={`table-row ${subscription.status}`}>
                            <div className="table-cell">
                              <div className="plan-info">
                                <strong>{subscription.course_plan?.plan_name || 'Premium Plan'}</strong>
                                <small>{subscription.course_plan?.plan_description}</small>
                              </div>
                            </div>
                            <div className="table-cell">
                              <span className={`status-badge ${subscription.status}`}>
                                {subscription.status || 'active'}
                              </span>
                            </div>
                            <div className="table-cell">
                              <div className="duration-info">
                                <strong>{startDate} - {endDate}</strong>
                                <small>{subscription.validity_days} days</small>
                              </div>
                            </div>
                            <div className="table-cell">
                              <div className="amount-info">
                                <strong>₹{subscription.amount}</strong>
                                {subscription.course_plan?.plan_discount && (
                                  <small>Discount: ₹{subscription.course_plan.plan_discount}</small>
                                )}
                              </div>
                            </div>
                            <div className="table-cell">
                              <button 
                                className="btn-action btn-view btn-small"
                                onClick={() => handleViewSubscriptionDetails(subscription)}
                              >
                                <i className="fas fa-eye"></i>
                                <span className="btn-text">Details</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Detailed Subscription View */}
                    {viewDetailSubscription && (
                      <div className="subscription-detail-overlay">
                        <div className="subscription-detail-card">
                          <div className="detail-header">
                            <h4>
                              <i className="fas fa-info-circle"></i>
                              {viewDetailSubscription.course_plan?.plan_name || 'Premium Plan'} - Details
                            </h4>
                            <button className="close-detail" onClick={closeDetailView}>
                              <i className="fas fa-times"></i>
                            </button>
                          </div>
                          
                          <div className="detail-content">
                            <div className="detail-grid">
                              {viewDetailSubscription.course_plan?.plan_description && (
                                <div className="detail-item">
                                  <span className="detail-label">Description:</span>
                                  <span className="detail-value">{viewDetailSubscription.course_plan.plan_description}</span>
                                </div>
                              )}
                              <div className="detail-item">
                                <span className="detail-label">Start Date:</span>
                                <span className="detail-value">{viewDetailSubscription.starts_at ? new Date(viewDetailSubscription.starts_at).toLocaleDateString() : 'N/A'}</span>
                              </div>
                              <div className="detail-item">
                                <span className="detail-label">End Date:</span>
                                <span className="detail-value">{viewDetailSubscription.expires_at ? new Date(viewDetailSubscription.expires_at).toLocaleDateString() : 'N/A'}</span>
                              </div>
                              <div className="detail-item">
                                <span className="detail-label">Amount Paid:</span>
                                <span className="detail-value">₹{viewDetailSubscription.amount}</span>
                              </div>
                              {viewDetailSubscription.course_plan?.plan_amount && (
                                <div className="detail-item">
                                  <span className="detail-label">Original Price:</span>
                                  <span className="detail-value">₹{viewDetailSubscription.course_plan.plan_amount}</span>
                                </div>
                              )}
                              {viewDetailSubscription.course_plan?.plan_discount && (
                                <div className="detail-item">
                                  <span className="detail-label">Discount:</span>
                                  <span className="detail-value">₹{viewDetailSubscription.course_plan.plan_discount}</span>
                                </div>
                              )}
                              <div className="detail-item">
                                <span className="detail-label">Validity:</span>
                                <span className="detail-value">{viewDetailSubscription.validity_days} days</span>
                              </div>
                              {viewDetailSubscription.course_plan?.plan_duration && (
                                <div className="detail-item">
                                  <span className="detail-label">Plan Duration:</span>
                                  <span className="detail-value">{viewDetailSubscription.course_plan.plan_duration} months</span>
                                </div>
                              )}
                              <div className="detail-item">
                                <span className="detail-label">Purchase Date:</span>
                                <span className="detail-value">{viewDetailSubscription.created_at ? new Date(viewDetailSubscription.created_at).toLocaleDateString() : 'N/A'}</span>
                              </div>
                              {viewDetailSubscription.razorpay_payment_id && (
                                <div className="detail-item">
                                  <span className="detail-label">Payment ID:</span>
                                  <span className="detail-value">{viewDetailSubscription.razorpay_payment_id}</span>
                                </div>
                              )}
                              {viewDetailSubscription.razorpay_order_id && (
                                <div className="detail-item">
                                  <span className="detail-label">Order ID:</span>
                                  <span className="detail-value">{viewDetailSubscription.razorpay_order_id}</span>
                                </div>
                              )}
                              {viewDetailSubscription.is_renewal !== undefined && (
                                <div className="detail-item">
                                  <span className="detail-label">Renewal:</span>
                                  <span className="detail-value">{viewDetailSubscription.is_renewal ? 'Yes' : 'No'}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="no-subscriptions">
                    <i className="fas fa-info-circle"></i>
                    <p>No subscription details found for this user.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeSubscriptionModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {showUserDetailsModal && selectedUserDetails && (
        <div className="modal-overlay" onClick={closeUserDetailsModal}>
          <div className="modal-content user-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <i className="fas fa-user"></i>
                {selectedUserDetails.name} - User Details
              </h3>
              <button className="modal-close" onClick={closeUserDetailsModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="user-details-container">
                {/* Personal Information Section */}
                <div className="details-section">
                  <h4><i className="fas fa-user-circle"></i> Personal Information</h4>
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Full Name:</span>
                      <span className="detail-value">{selectedUserDetails.name}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Email:</span>
                      <span className="detail-value">
                        {selectedUserDetails.email}
                        {selectedUserDetails.email_verified_at && (
                          <span className="verified-badge-small">
                            <i className="fas fa-check-circle"></i> Verified
                          </span>
                        )}
                      </span>
                    </div>
                    {selectedUserDetails.contact_number && (
                      <div className="detail-item">
                        <span className="detail-label">Phone Number:</span>
                        <span className="detail-value">{selectedUserDetails.contact_number}</span>
                      </div>
                    )}
                    {selectedUserDetails.date_of_birth && (
                      <div className="detail-item">
                        <span className="detail-label">Date of Birth:</span>
                        <span className="detail-value">{selectedUserDetails.date_of_birth}</span>
                      </div>
                    )}
                    {selectedUserDetails.gender && (
                      <div className="detail-item">
                        <span className="detail-label">Gender:</span>
                        <span className="detail-value">{selectedUserDetails.gender}</span>
                      </div>
                    )}
                    <div className="detail-item">
                      <span className="detail-label">Role:</span>
                      <span className={`role-badge ${selectedUserDetails.role}`}>
                        {selectedUserDetails.role === 'admin' ? 
                          <><i className="fas fa-crown"></i> Admin</> : 
                          <><i className="fas fa-user"></i> User</>
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Location Information Section */}
                {(selectedUserDetails.city || selectedUserDetails.state || selectedUserDetails.country || selectedUserDetails.pincode || selectedUserDetails.address) && (
                  <div className="details-section">
                    <h4><i className="fas fa-map-marker-alt"></i> Location Information</h4>
                    <div className="details-grid">
                      {selectedUserDetails.city && (
                        <div className="detail-item">
                          <span className="detail-label">City:</span>
                          <span className="detail-value">{selectedUserDetails.city}</span>
                        </div>
                      )}
                      {selectedUserDetails.state && (
                        <div className="detail-item">
                          <span className="detail-label">State:</span>
                          <span className="detail-value">{selectedUserDetails.state}</span>
                        </div>
                      )}
                      {selectedUserDetails.country && (
                        <div className="detail-item">
                          <span className="detail-label">Country:</span>
                          <span className="detail-value">{selectedUserDetails.country}</span>
                        </div>
                      )}
                      {selectedUserDetails.pincode && (
                        <div className="detail-item">
                          <span className="detail-label">PIN Code:</span>
                          <span className="detail-value">{selectedUserDetails.pincode}</span>
                        </div>
                      )}
                      {selectedUserDetails.address && (
                        <div className="detail-item">
                          <span className="detail-label">Address:</span>
                          <span className="detail-value">{selectedUserDetails.address}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Academic Information Section */}
                <div className="details-section">
                  <h4><i className="fas fa-graduation-cap"></i> Academic Information</h4>
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Course:</span>
                      <span className={`course-badge ${selectedUserDetails.course?.toLowerCase() || 'none'}`}>
                        {selectedUserDetails.course || 'Not Selected'}
                      </span>
                    </div>
                    {selectedUserDetails.education && (
                      <div className="detail-item">
                        <span className="detail-label">Educational Background:</span>
                        <span className="detail-value">{selectedUserDetails.education}</span>
                      </div>
                    )}
                    {selectedUserDetails.institution && (
                      <div className="detail-item">
                        <span className="detail-label">Institution:</span>
                        <span className="detail-value">{selectedUserDetails.institution}</span>
                      </div>
                    )}
                    {selectedUserDetails.year_of_study && (
                      <div className="detail-item">
                        <span className="detail-label">Year of Study:</span>
                        <span className="detail-value">{selectedUserDetails.year_of_study}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subscription Information Section */}
                <div className="details-section">
                  <h4><i className="fas fa-gem"></i> Subscription Information</h4>
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Subscription Status:</span>
                      <span className={`subscription-badge ${(selectedUserDetails.is_subscribed === 1 || (selectedUserDetails.subscriptions && selectedUserDetails.subscriptions.some(sub => sub.status === 'active'))) ? 'premium' : 'free'}`}>
                        {(selectedUserDetails.is_subscribed === 1 || (selectedUserDetails.subscriptions && selectedUserDetails.subscriptions.some(sub => sub.status === 'active'))) ? 
                          <><i className="fas fa-gem"></i> Premium</> : 
                          <><i className="fas fa-gift"></i> Free</>
                        }
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Active Subscriptions:</span>
                      <span className="detail-value">
                        {selectedUserDetails.subscriptions ? 
                          selectedUserDetails.subscriptions.filter(sub => sub.status === 'active').length : 0}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Total Subscriptions:</span>
                      <span className="detail-value">
                        {selectedUserDetails.subscriptions ? selectedUserDetails.subscriptions.length : 0}
                      </span>
                    </div>
                    {selectedUserDetails.subscriptions && selectedUserDetails.subscriptions.length > 0 && (
                      <div className="detail-item full-width">
                        <span className="detail-label">Recent Subscription:</span>
                        <div className="recent-subscription">
                          {(() => {
                            const recentSub = selectedUserDetails.subscriptions[0];
                            return (
                              <div className="subscription-summary">
                                <strong>{recentSub.course_plan?.plan_name || 'Premium Plan'}</strong>
                                <small>
                                  Status: <span className={`status-badge ${recentSub.status}`}>{recentSub.status}</span>
                                  {recentSub.expires_at && (
                                    <> | Expires: {new Date(recentSub.expires_at).toLocaleDateString()}</>
                                  )}
                                </small>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Test Performance Section */}
                <div className="details-section">
                  <h4><i className="fas fa-chart-line"></i> Test Performance</h4>
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Total Tests Attempted:</span>
                      <span className="detail-value attempts-count">
                        {selectedUserDetails.test_attempts_count || 0}
                      </span>
                    </div>
                    {selectedUserDetails.average_score && (
                      <div className="detail-item">
                        <span className="detail-label">Average Score:</span>
                        <span className="detail-value">
                          {selectedUserDetails.average_score}%
                        </span>
                      </div>
                    )}
                    {selectedUserDetails.best_score && (
                      <div className="detail-item">
                        <span className="detail-label">Best Score:</span>
                        <span className="detail-value">
                          {selectedUserDetails.best_score}%
                        </span>
                      </div>
                    )}
                    {selectedUserDetails.last_test_date && (
                      <div className="detail-item">
                        <span className="detail-label">Last Test Date:</span>
                        <span className="detail-value">
                          {new Date(selectedUserDetails.last_test_date).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Account Information Section */}
                <div className="details-section">
                  <h4><i className="fas fa-calendar-alt"></i> Account Information</h4>
                  <div className="details-grid">
                    {selectedUserDetails.created_at && (
                      <div className="detail-item">
                        <span className="detail-label">Account Created:</span>
                        <span className="detail-value">
                          {new Date(selectedUserDetails.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {selectedUserDetails.updated_at && (
                      <div className="detail-item">
                        <span className="detail-label">Last Updated:</span>
                        <span className="detail-value">
                          {new Date(selectedUserDetails.updated_at).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    <div className="detail-item">
                      <span className="detail-label">Email Verified:</span>
                      <span className="detail-value">
                        {selectedUserDetails.email_verified_at ? (
                          <span className="verified-text">
                            <i className="fas fa-check-circle"></i>
                            {new Date(selectedUserDetails.email_verified_at).toLocaleDateString()}
                          </span>
                        ) : (
                          <span className="unverified-text">
                            <i className="fas fa-times-circle"></i>
                            Not Verified
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Account Status:</span>
                      <span className="detail-value">
                        <span className={`status-badge ${selectedUserDetails.status || 'active'}`}>
                          {selectedUserDetails.status === 'inactive' ? (
                            <><i className="fas fa-times-circle"></i> Inactive</>
                          ) : (
                            <><i className="fas fa-check-circle"></i> Active</>
                          )}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions Section */}
                <div className="details-section">
                  <h4><i className="fas fa-tools"></i> Quick Actions</h4>
                  <div className="quick-actions">
                    <button className="btn-action btn-edit">
                      <i className="fas fa-edit"></i>
                      <span className="btn-text">Edit User</span>
                    </button>
                    {selectedUserDetails.subscriptions && selectedUserDetails.subscriptions.length > 0 && (
                      <button 
                        className="btn-action btn-subscription"
                        onClick={() => {
                          closeUserDetailsModal();
                          handleViewSubscriptions(selectedUserDetails);
                        }}
                      >
                        <i className="fas fa-gem"></i>
                        <span className="btn-text">View Subscriptions</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeUserDetailsModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {!loading && pagination.last_page > 1 && (
        <div className="pagination-container">
          <div className="pagination-info">
            <span>
              Showing {((pagination.current_page - 1) * pagination.per_page) + 1} to{' '}
              {Math.min(pagination.current_page * pagination.per_page, pagination.total)} of{' '}
              {pagination.total} results
            </span>
          </div>
          
          <div className="pagination-controls">
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(pagination.current_page - 1)}
              disabled={pagination.current_page === 1}
            >
              ← Previous
            </button>
            
            {/* Page Numbers */}
            <div className="page-numbers">
              {Array.from({ length: Math.min(5, pagination.last_page) }, (_, i) => {
                let pageNum;
                if (pagination.last_page <= 5) {
                  pageNum = i + 1;
                } else if (pagination.current_page <= 3) {
                  pageNum = i + 1;
                } else if (pagination.current_page >= pagination.last_page - 2) {
                  pageNum = pagination.last_page - 4 + i;
                } else {
                  pageNum = pagination.current_page - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    className={`page-number ${pageNum === pagination.current_page ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(pagination.current_page + 1)}
              disabled={!pagination.has_more}
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {!loading && filteredUsers.length === 0 && !error && (
        <div className="empty-state">
          {users.length === 0 ? (
            <>
              <i className="bi bi-people" style={{ fontSize: '48px', marginBottom: '16px' }}></i>
              <p>No users found</p>
              <button className="retry-btn" onClick={refreshUsers}>
                Try Again
              </button>
            </>
          ) : (
            <>
              <i className="bi bi-search" style={{ fontSize: '48px', marginBottom: '16px' }}></i>
              <p>No users match the current filters</p>
              <button className="retry-btn" onClick={() => {setRoleFilter('all'); setSearchTerm('');}}>
                Clear Filters
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Users;
