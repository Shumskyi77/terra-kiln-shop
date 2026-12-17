import { useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function deriveName(email) {
  const local = email.split('@')[0] || 'Demo'
  const parts = local.split(/[._-]+/).filter(Boolean)
  const words = parts.map(
    (part) => part.charAt(0).toUpperCase() + part.slice(1),
  )
  return words.join(' ') || 'Demo'
}

function LoginForm({ onSwitch, onBack, onSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)

  function updateField(field, value, setter) {
    setter(value)
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Enter an email in the format name@example.com.'
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }
    setErrors(nextErrors)

    const first = nextErrors.email
      ? 'login-email'
      : nextErrors.password
        ? 'login-password'
        : null
    if (first) {
      window.requestAnimationFrame(() => {
        document.getElementById(first)?.focus()
      })
      return
    }

    const cleanEmail = email.trim()
    onSuccess({ name: deriveName(cleanEmail), email: cleanEmail })
  }

  return (
    <section className="subpage auth" aria-labelledby="login-title">
      <div className="wrap">
        <button type="button" className="back-link" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to shop
        </button>

        <div className="auth__grid">
          <div className="auth__intro">
            <h1 id="login-title" className="subpage__title">
              Sign in
            </h1>
            <p className="subpage__intro">
              Keep an order list for this demo session and return to your
              account at any time.
            </p>
            <p className="auth__note">
              Demo login: any valid-format email and password works. Nothing is
              sent or stored.
            </p>
            <p className="auth__switch">
              New here?{' '}
              <button
                type="button"
                className="text-btn"
                onClick={() => onSwitch('register')}
              >
                Create an account
              </button>
            </p>
          </div>

          <form className="auth__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="login-email" className="field__label">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                className="field__control"
                type="email"
                autoComplete="email"
                spellCheck={false}
                autoCapitalize="none"
                required
                value={email}
                onChange={(event) => updateField('email', event.target.value, setEmail)}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
              {errors.email && (
                <p id="login-email-error" className="field__error" aria-live="polite">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="login-password" className="field__label">
                Password
              </label>
              <div className="password-field">
                <input
                  id="login-password"
                  name="password"
                  className="field__control"
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) =>
                    updateField('password', event.target.value, setPassword)
                  }
                  aria-invalid={errors.password ? 'true' : undefined}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShow((current) => !current)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="field__error" aria-live="polite">
                  {errors.password}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn--primary auth__submit">
              Sign in <span className="arrow" aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function RegisterForm({ onSwitch, onBack, onSuccess }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Enter your name.'
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Enter an email in the format name@example.com.'
    }
    if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }
    if (values.confirm !== values.password) {
      nextErrors.confirm = 'Passwords do not match. Re-enter the same password.'
    }
    setErrors(nextErrors)

    const order = ['name', 'email', 'password', 'confirm']
    const first = order.find((key) => nextErrors[key])
    if (first) {
      window.requestAnimationFrame(() => {
        document.getElementById(`register-${first}`)?.focus()
      })
      return
    }

    const cleanEmail = values.email.trim()
    onSuccess({ name: values.name.trim(), email: cleanEmail })
  }

  return (
    <section className="subpage auth" aria-labelledby="register-title">
      <div className="wrap">
        <button type="button" className="back-link" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to shop
        </button>

        <div className="auth__grid">
          <div className="auth__intro">
            <h1 id="register-title" className="subpage__title">
              Create an account
            </h1>
            <p className="subpage__intro">
              A name, an email and a password for the demo account. Nothing is
              sent, and only your name and email are kept in this browser.
            </p>
            <p className="auth__note">
              Demo registration: any valid name, email and 8+ character password
              works. Credentials are not stored or sent.
            </p>
            <p className="auth__switch">
              Already have an account?{' '}
              <button
                type="button"
                className="text-btn"
                onClick={() => onSwitch('login')}
              >
                Sign in
              </button>
            </p>
          </div>

          <form className="auth__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="register-name" className="field__label">
                Name
              </label>
              <input
                id="register-name"
                name="name"
                className="field__control"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(event) => updateField('name', event.target.value)}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'register-name-error' : undefined}
              />
              {errors.name && (
                <p id="register-name-error" className="field__error" aria-live="polite">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="register-email" className="field__label">
                Email
              </label>
              <input
                id="register-email"
                name="email"
                className="field__control"
                type="email"
                autoComplete="email"
                spellCheck={false}
                autoCapitalize="none"
                required
                value={values.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
              />
              {errors.email && (
                <p id="register-email-error" className="field__error" aria-live="polite">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="register-password" className="field__label">
                Password
              </label>
              <div className="password-field">
                <input
                  id="register-password"
                  name="password"
                  className="field__control"
                  type={show ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={values.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  aria-invalid={errors.password ? 'true' : undefined}
                  aria-describedby={
                    errors.password ? 'register-password-error' : undefined
                  }
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShow((current) => !current)}
                  aria-label={show ? 'Hide passwords' : 'Show passwords'}
                >
                  {show ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p id="register-password-error" className="field__error" aria-live="polite">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="register-confirm" className="field__label">
                Confirm password
              </label>
              <input
                id="register-confirm"
                name="confirm"
                className="field__control"
                type={show ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={values.confirm}
                onChange={(event) => updateField('confirm', event.target.value)}
                aria-invalid={errors.confirm ? 'true' : undefined}
                aria-describedby={
                  errors.confirm ? 'register-confirm-error' : undefined
                }
              />
              {errors.confirm && (
                <p id="register-confirm-error" className="field__error" aria-live="polite">
                  {errors.confirm}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn--primary auth__submit">
              Create account <span className="arrow" aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default function Auth({ mode, onSwitch, onBack, onSuccess }) {
  if (mode === 'register') {
    return (
      <RegisterForm onSwitch={onSwitch} onBack={onBack} onSuccess={onSuccess} />
    )
  }
  return <LoginForm onSwitch={onSwitch} onBack={onBack} onSuccess={onSuccess} />
}
