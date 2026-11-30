import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { CREATE_REVIEW } from '../graphql/mutations';
import theme from '../theme';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
    gap: 12,
  },
  fieldGroup: {
    gap: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#c8ccd0',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: theme.fontSizes.body,
    fontFamily: theme.fonts.main,
    color: theme.colors.textPrimary,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 14,
    alignItems: 'center',
  },
});

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number between 0 and 100')
    .integer('Rating must be an integer')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100')
    .required('Rating is required'),
  text: yup.string(),
});

export const CreateReviewContainer = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const hasError = (field) =>
    Boolean(formik.touched[field] && formik.errors[field]);

  return (
    <View style={styles.container}>
      <View style={styles.fieldGroup}>
        <TextInput
          style={[styles.input, hasError('ownerName') && styles.inputError]}
          placeholder="Repository owner name"
          placeholderTextColor={theme.colors.textSecondary}
          autoCapitalize="none"
          value={formik.values.ownerName}
          onChangeText={formik.handleChange('ownerName')}
          onBlur={formik.handleBlur('ownerName')}
        />
        {hasError('ownerName') && (
          <Text color="error">{formik.errors.ownerName}</Text>
        )}
      </View>

      <View style={styles.fieldGroup}>
        <TextInput
          style={[
            styles.input,
            hasError('repositoryName') && styles.inputError,
          ]}
          placeholder="Repository name"
          placeholderTextColor={theme.colors.textSecondary}
          autoCapitalize="none"
          value={formik.values.repositoryName}
          onChangeText={formik.handleChange('repositoryName')}
          onBlur={formik.handleBlur('repositoryName')}
        />
        {hasError('repositoryName') && (
          <Text color="error">{formik.errors.repositoryName}</Text>
        )}
      </View>

      <View style={styles.fieldGroup}>
        <TextInput
          style={[styles.input, hasError('rating') && styles.inputError]}
          placeholder="Rating between 0 and 100"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="numeric"
          value={formik.values.rating}
          onChangeText={formik.handleChange('rating')}
          onBlur={formik.handleBlur('rating')}
        />
        {hasError('rating') && (
          <Text color="error">{formik.errors.rating}</Text>
        )}
      </View>

      <View style={styles.fieldGroup}>
        <TextInput
          style={[
            styles.input,
            styles.multilineInput,
            hasError('text') && styles.inputError,
          ]}
          placeholder="Review"
          placeholderTextColor={theme.colors.textSecondary}
          multiline
          value={formik.values.text}
          onChangeText={formik.handleChange('text')}
          onBlur={formik.handleBlur('text')}
        />
        {hasError('text') && <Text color="error">{formik.errors.text}</Text>}
      </View>

      <Pressable style={styles.button} onPress={formik.handleSubmit}>
        <Text color="white" fontWeight="bold">
          Create a review
        </Text>
      </Pressable>
    </View>
  );
};

const CreateReview = () => {
  const [mutate] = useMutation(CREATE_REVIEW);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    const { ownerName, repositoryName, rating, text } = values;

    try {
      const { data } = await mutate({
        variables: {
          review: {
            ownerName,
            repositoryName,
            rating: Number(rating),
            text,
          },
        },
      });

      if (data?.createReview?.repositoryId) {
        navigate(`/repositories/${data.createReview.repositoryId}`);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return <CreateReviewContainer onSubmit={onSubmit} />;
};

export default CreateReview;
