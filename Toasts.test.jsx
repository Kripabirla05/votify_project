/** @jest-environment jsdom */
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { useToasts, ToastStack } from '../components/common/Toasts';

function Demo() {
  const { toasts, addToast, removeToast } = useToasts();
  return (
    <>
      <button type="button" onClick={() => addToast('Saved', 'success')}>Save</button>
      <ToastStack toasts={toasts} onClose={removeToast} />
    </>
  );
}

test('shows a toast and lets the user dismiss it', () => {
  render(<Demo />);
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByText('Saved')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
  expect(screen.queryByText('Saved')).not.toBeInTheDocument();
});
