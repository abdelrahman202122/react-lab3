import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { object, string, ref } from 'yup';
import { useAuth } from '../context/AuthProvider';

let signupSchema = object({
  name: string().required('Name is required'),
  email: string().email('Invalid email').required('Email is required'),
  password: string()
    .min(6, 'Minimum 6 characters')
    .required('Password is required'),
  confirmPassword: string()
    .oneOf([ref('password')], 'Passwords must match')
    .required('Confirm your password'),
});

const SignupForm = () => {
  const { login } = useAuth();

  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      console.log('Signup successful', values);
      login('dummyToken');
      navigate('/home');
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Sign Up</h2>

        <div>
          <input
            name="name"
            placeholder="Full Name"
            onChange={formik.handleChange}
            value={formik.values.name}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {formik.errors.name && (
            <p className="text-red-500 text-sm">{formik.errors.name}</p>
          )}
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={formik.handleChange}
            value={formik.values.email}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {formik.errors.email && (
            <p className="text-red-500 text-sm">{formik.errors.email}</p>
          )}
        </div>

        <div>
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={formik.handleChange}
            value={formik.values.password}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {formik.errors.password && (
            <p className="text-red-500 text-sm">{formik.errors.password}</p>
          )}
        </div>

        <div>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={formik.handleChange}
            value={formik.values.confirmPassword}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {formik.errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {formik.errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition"
        >
          Sign Up
        </button>
        <p className="text-center">
          Or{' '}
          <Link to={'/login'} className="text-blue-500">
            Login
          </Link>{' '}
          if you have an account.
        </p>
      </form>
    </div>
  );
};

export default SignupForm;
