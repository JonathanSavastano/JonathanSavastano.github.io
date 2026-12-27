import { Link } from 'react-router-dom';
import useTitle from '../useTitle';

function NotFound() {
  useTitle('Page not found');
  return (
    <div className="page">
      <h1>Page not found</h1>
      <p className="lede">There is nothing at this address. Search for a project above, or start from the board.</p>
      <p><Link to="/" className="btn primary">Go to the board</Link></p>
    </div>
  );
}

export default NotFound;
