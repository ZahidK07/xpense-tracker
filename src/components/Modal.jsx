import Modal from "react-modal";

Modal.setAppElement("#root");

function CustomModal({ isOpen, onClose, children, className = "modal" }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={className}
      overlayClassName="modal-overlay"
      shouldCloseOnOverlayClick={true}
      shouldCloseOnEsc={true}
    >
      {children}
    </Modal>
  );
}

export default CustomModal;
