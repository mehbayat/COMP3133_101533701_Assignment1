import User from '../models/User.js';
import Employee from '../models/Employee.js';
import { GraphQLError } from 'graphql';
import { v2 as cloudinary } from 'cloudinary';

const resolvers = {
  Query: {
    // Login - allow username or email
    login: async (_, { usernameOrEmail, password }) => {
      const user = await User.findOne({
        $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
      });

      if (!user) {
        throw new GraphQLError('Invalid username/email or password', {
          extensions: { code: 'AUTHENTICATION_ERROR' },
        });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        throw new GraphQLError('Invalid username/email or password', {
          extensions: { code: 'AUTHENTICATION_ERROR' },
        });
      }

      return {
        message: 'Login successful',
        user,
      };
    },

    // Get all employees
    getAllEmployees: async () => {
      return await Employee.find();
    },

    // Search employee by ID
    searchEmployeeById: async (_, { eid }) => {
      const employee = await Employee.findById(eid);
      if (!employee) {
        throw new GraphQLError('Employee not found', {
          extensions: { code: 'NOT_FOUND' },
        });
      }
      return employee;
    },

    // Search by designation or department
    searchEmployeeByDesignationOrDepartment: async (_, { designation, department }) => {
      if (!designation && !department) {
        throw new GraphQLError('Please provide designation or department', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const filter = {};
      if (designation) filter.designation = new RegExp(designation, 'i');
      if (department) filter.department = new RegExp(department, 'i');

      return await Employee.find(filter);
    },
  },

  Mutation: {
    // Signup
    signup: async (_, { username, email, password }) => {
      const existingUser = await User.findOne({
        $or: [{ username }, { email }],
      });

      if (existingUser) {
        throw new GraphQLError('Username or email already exists', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      if (password.length < 6) {
        throw new GraphQLError('Password must be at least 6 characters', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const user = new User({ username, email, password });
      return await user.save();
    },

    // Add new employee
    addEmployee: async (_, args) => {
      const existingEmployee = await Employee.findOne({ email: args.email });
      if (existingEmployee) {
        throw new GraphQLError('Employee with this email already exists', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      if (args.salary < 1000) {
        throw new GraphQLError('Salary must be at least 1000', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      if (!['Male', 'Female', 'Other'].includes(args.gender)) {
        throw new GraphQLError('Gender must be Male, Female, or Other', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      // Upload photo to Cloudinary if provided
      let photoUrl = null;
      if (args.employee_photo) {
        try {
          const uploadResult = await cloudinary.uploader.upload(args.employee_photo, {
            folder: 'employee_photos',
          });
          photoUrl = uploadResult.secure_url;
        } catch (err) {
          console.error('Cloudinary upload error:', err.message);
          photoUrl = args.employee_photo; // fallback to provided URL/path
        }
      }

      const employee = new Employee({
        ...args,
        employee_photo: photoUrl,
      });
      return await employee.save();
    },

    // Update employee by ID
    updateEmployeeById: async (_, { eid, ...updates }) => {
      if (updates.salary !== undefined && updates.salary < 1000) {
        throw new GraphQLError('Salary must be at least 1000', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      if (updates.gender && !['Male', 'Female', 'Other'].includes(updates.gender)) {
        throw new GraphQLError('Gender must be Male, Female, or Other', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      // Upload new photo to Cloudinary if provided
      if (updates.employee_photo) {
        try {
          const uploadResult = await cloudinary.uploader.upload(updates.employee_photo, {
            folder: 'employee_photos',
          });
          updates.employee_photo = uploadResult.secure_url;
        } catch (err) {
          console.error('Cloudinary upload error:', err.message);
          // keep the provided value as fallback
        }
      }

      // Remove undefined fields
      Object.keys(updates).forEach(
        (key) => updates[key] === undefined && delete updates[key]
      );

      const employee = await Employee.findByIdAndUpdate(eid, updates, {
        new: true,
        runValidators: true,
      });

      if (!employee) {
        throw new GraphQLError('Employee not found', {
          extensions: { code: 'NOT_FOUND' },
        });
      }
      return employee;
    },

    // Delete employee by ID
    deleteEmployeeById: async (_, { eid }) => {
      const employee = await Employee.findByIdAndDelete(eid);
      if (!employee) {
        throw new GraphQLError('Employee not found', {
          extensions: { code: 'NOT_FOUND' },
        });
      }
      return employee;
    },
  },
};

export default resolvers;
