
'use client'
import ImageWithBasePath from "@/components/imageWithBasePath";
import { useAuth } from "@/contexts/AuthContext";
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import Link from "next/link";
import { useState } from "react";
import * as Yup from 'yup';


type PasswordField = "password";

interface LoginFormValues {
  username: string;
  password: string;
  rememberMe: boolean;
}

const LoginPage = () => {
  const t = useTranslations();
  const { loginUser, error, clearError } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
  });

  const togglePasswordVisibility = (field: PasswordField) => {
    setPasswordVisibility((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const initialValues: LoginFormValues = {
    username: 'admin',
    password: '1234',
    rememberMe: false,
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required(t('Validation.usernameRequired')),
    password: Yup.string()
      .required(t('Validation.passwordRequired')),
  });

  const handleSubmit = async (values: LoginFormValues, { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }) => {
    try {
      clearError();
      setIsLoading(true);
      await loginUser(values.username, values.password);
    } catch (err) {
    } finally {
      setIsLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="container-fuild">
        <div className="login-wrapper w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          <div className="row">
            <div className="col-lg-6">
              <div className="d-lg-flex align-items-center justify-content-center bg-light-300 d-lg-block d-none flex-wrap vh-100 overflowy-auto bg-01">
                <div>
                  <ImageWithBasePath
                    className="h-100 w-100"
                    src="/assets/img/authentication/authentication-06.svg"
                    alt="Img"
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
                <div className="col-md-8 mx-auto p-4">
                  <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                  >
                    {({ isSubmitting, values }) => (
                      <Form>
                        <div>
                          <div className="mx-auto mb-5 text-center">
                            <ImageWithBasePath
                              src="/assets/img/authentication/authentication-logo.svg"
                              className="img-fluid"
                              alt="Logo"
                            />
                          </div>
                          <div className="card">
                            <div className="card-body p-4">
                              {error && (
                                <div className="alert alert-danger" role="alert">
                                  {error}
                                </div>
                              )}
                              <div className="mb-4">
                                <h2 className="mb-2">{t('LoginPage.welcome')}</h2>
                                <p className="mb-0">
                                  {t('LoginPage.signInPrompt')}
                                </p>
                              </div>
                              <div className="mb-3 mt-4">
                                <label className="form-label">{t('LoginPage.usernameLabel')}</label>
                                <div className="input-icon mb-3 position-relative">
                                  <span className="input-icon-addon">
                                    <i className="ti ti-mail" />
                                  </span>
                                  <Field
                                    type="text"
                                    name="username"
                                    className="form-control"
                                  />
                                </div>
                                <ErrorMessage name="username" component="div" className="text-danger small" />

                                <label className="form-label">{t('LoginPage.passwordLabel')}</label>
                                <div className="pass-group">
                                  <Field
                                    name="password"
                                    type={passwordVisibility.password ? "text" : "password"}
                                    className="pass-input form-control"
                                  />
                                  <span
                                    className={`ti toggle-passwords ${passwordVisibility.password ? "ti-eye" : "ti-eye-off"
                                      }`}
                                    onClick={() => togglePasswordVisibility("password")}
                                    style={{ cursor: 'pointer' }}
                                  ></span>
                                </div>
                                <ErrorMessage name="password" component="div" className="text-danger small" />
                              </div>
                              <div className="form-wrap form-wrap-checkbox mb-3">
                                <div className="d-flex align-items-center">
                                  <div className="form-check form-check-md mb-0">
                                    <Field
                                      type="checkbox"
                                      id="rememberMe"
                                      name="rememberMe"
                                      className="form-check-input mt-0"
                                    />
                                    <label
                                      className="form-check-label ms-2"
                                      htmlFor="rememberMe"
                                    >
                                      {t('LoginPage.rememberMe')}
                                    </label>
                                  </div>
                                  <div className="ms-auto">
                                    <Link
                                      href="#"
                                      className="text-primary text-decoration-none"
                                    >
                                      {t('LoginPage.forgotPassword')}
                                    </Link>
                                  </div>
                                </div>
                              </div>
                              <div className="d-grid">
                                <button
                                  type="submit"
                                  className="btn btn-primary btn-lg"
                                  disabled={isSubmitting || isLoading}
                                >
                                  {(isSubmitting || isLoading) ? (
                                    <>
                                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                      {t('LoginPage.signInPrompt')}
                                    </>
                                  ) : (
                                    t('LoginPage.signInButton')
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Form>
                    )}
                  </Formik>
                  <div className="mt-5 text-center">
                    <p className="mb-0 ">{t('LoginPage.copyright')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
