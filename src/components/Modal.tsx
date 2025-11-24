import React from "react";
import "../styles/modal.css";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ children, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>
          X
        </button>

        {children}
      </div>
    </div>
  );
};

export default Modal;
