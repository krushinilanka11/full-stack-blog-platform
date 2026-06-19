import { Link } from 'react-router-dom';

export default function Navbar(){

return(

<div>

<Link to='/'>Home</Link>

{' | '}

<Link to='/login'>Login</Link>

{' | '}

<Link to='/register'>Register</Link>

{' | '}

<Link to='/dashboard'>Dashboard</Link>

{' | '}

<Link to='/create'>Create Post</Link>

</div>

);

}