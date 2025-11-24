import {useState, useEffect } from 'react';

interface ModalInterface {
  title: string;
  action: () => void;
  showModal: boolean;
  shouldSubmit: boolean
  children: React.ReactNode;
};

export default function Modal({
  title,
  action,
  showModal,
  shouldSubmit,
  children,
}: ModalInterface) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(showModal);
  }, [showModal]);

  return (
    <div
      className='modal'
      tabIndex={-1}
      style={{ display: isOpen ? 'block' : 'none' }}
    >
      <div className='modal-dialog'>
        <div className='modal-content'>
          <div className='modal-header'>
            <h5 className='modal-title'>{title}</h5>
            <button
              type='button'
              className='btn-close'
              onClick={() => setIsOpen(false)}
              aria-label='Close'
            ></button>
          </div>
          <div className='modal-body'>{children}</div>
          <div className='modal-footer'>
            <button
              type='button'
              className='btn btn-secondary'
              onClick={() => setIsOpen(false)}
            >
              Close
            </button>
            <button
              disabled={!shouldSubmit}
              type='button'
              className='btn btn-primary'
              onClick={() => action()}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}