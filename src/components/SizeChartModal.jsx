import React from 'react';

const SizeChartModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  const isTee = product.category === 'T-shirts';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="size-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>[ size.chart ] &mdash; {product.name}</h3>
          <button className="close-modal-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <p className="size-guide-desc">
            Measurements below represent dimensions for **NoLabel** garments. Please compare these with your best-fitting clothing.
          </p>

          {isTee ? (
            
            <div className="table-responsive">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>Size Tag</th>
                    <th>Chest (Inches)</th>
                    <th>Chest (CM)</th>
                    <th>Length (Inches)</th>
                    <th>Length (CM)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>S</strong></td>
                    <td>38"</td>
                    <td>96 cm</td>
                    <td>27"</td>
                    <td>68 cm</td>
                  </tr>
                  <tr>
                    <td><strong>M</strong></td>
                    <td>40"</td>
                    <td>101 cm</td>
                    <td>28"</td>
                    <td>71 cm</td>
                  </tr>
                  <tr>
                    <td><strong>L</strong></td>
                    <td>42"</td>
                    <td>106 cm</td>
                    <td>29"</td>
                    <td>73 cm</td>
                  </tr>
                  <tr>
                    <td><strong>XL</strong></td>
                    <td>44"</td>
                    <td>111 cm</td>
                    <td>30"</td>
                    <td>76 cm</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            
            <div className="table-responsive">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>Size Tag</th>
                    <th>Waist (Inches)</th>
                    <th>Waist (CM)</th>
                    <th>Inseam (Inches)</th>
                    <th>Inseam (CM)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>S (30)</strong></td>
                    <td>30"</td>
                    <td>76 cm</td>
                    <td>30"</td>
                    <td>76 cm</td>
                  </tr>
                  <tr>
                    <td><strong>M (32)</strong></td>
                    <td>32"</td>
                    <td>81 cm</td>
                    <td>31"</td>
                    <td>78 cm</td>
                  </tr>
                  <tr>
                    <td><strong>L (34)</strong></td>
                    <td>34"</td>
                    <td>86 cm</td>
                    <td>32"</td>
                    <td>81 cm</td>
                  </tr>
                  <tr>
                    <td><strong>XL (36)</strong></td>
                    <td>36"</td>
                    <td>91 cm</td>
                    <td>32"</td>
                    <td>81 cm</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          <div className="size-modal-footer">
            <button className="close-chart-btn" onClick={onClose}>
              Close Size Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeChartModal;
