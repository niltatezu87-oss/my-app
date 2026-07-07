import React, { useState } from "react";
import "./App.css";
// Firebase
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
// Pages
import TopPage from "./TopPage";
import BookingPage from './pages/BookingPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const initialValues = { userName: "", mailAddress: "", passWord: "" };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [firebaseError, setFirebaseError] = useState("");

  // ログイン状態・画面管理
  const [isLoggedIn, setIsLoggedIn] = useState(false); // デフォルトは未ログインに
  const [isSignUp, setIsSignUp] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState({ userName: "ゲスト", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const validate = (values) => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (isSignUp && !values.userName) errors.userName = "*ユーザー名を入力して下さい．";
    if (!values.mailAddress) errors.mailAddress = "*メールアドレスを入力して下さい．";
    else if (!emailRegex.test(values.mailAddress)) errors.mailAddress = "*正しいメールアドレスを入力して下さい．";
    if (!values.passWord) errors.passWord = "*パスワードを入力して下さい．";
    else if (values.passWord.length < 8 || values.passWord.length > 15) errors.passWord = "*8文字以上15文字以内で入力して下さい.";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFirebaseError("");
    const errors = validate(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length !== 0) return;

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, formValues.mailAddress, formValues.passWord);
      } else {
        await signInWithEmailAndPassword(auth, formValues.mailAddress, formValues.passWord);
      }

      setLoggedInUser({
        userName: formValues.userName || formValues.mailAddress.split('@')[0],
        email: formValues.mailAddress,
      });
      setIsLoggedIn(true);
      // フォームをクリア
      setFormValues(initialValues);
      setFormErrors({});
    } catch (error) {
      console.error('auth error:', error.code || error.message);
      switch (error.code) {
        case "auth/email-already-in-use":
          setFirebaseError("このメールアドレスは既に登録されています。");
          break;
        case "auth/wrong-password":
        case "auth/invalid-credential":
          setFirebaseError("メールアドレスまたはパスワードが間違っています。");
          break;
        case "auth/invalid-email":
          setFirebaseError("メールアドレスの形式が正しくありません。");
          break;
        case "auth/weak-password":
          setFirebaseError("パスワードが短すぎます（最低6文字以上）。");
          break;
        default:
          setFirebaseError("エラーが発生しました。時間をおいて再度お試しください。");
      }
      setIsLoggedIn(false);
    }
  };

  const toggleMode = (e) => {
    e && e.preventDefault();
    setIsSignUp(prev => !prev);
    setFormValues(initialValues);
    setFormErrors({});
    setFirebaseError("");
  };

  // ログアウト
  const handleLogout = () => {
    // 必要に応じて Firebase signOut を呼ぶ（省略可）
    setIsLoggedIn(false);
    setLoggedInUser({ userName: "ゲスト", email: "" });
  };

  // ログイン済みならルーティングを有効にしてTopPageを表示
  if (isLoggedIn) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TopPage userName={loggedInUser.userName} onLogout={handleLogout} />} />
          <Route path="/booking/:movieId" element={<BookingPage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // 未ログイン時はログインフォームを表示
  return (
    <div className="formContainer">
      <form className="loginCard" onSubmit={handleSubmit}>
        <h1 className="formTitle">{isSignUp ? "新規登録" : "ログイン"}</h1>

        <div className="uiForm">
          {firebaseError && <p className="errorMsg" style={{ textAlign: "center", fontWeight: "700" }}>{firebaseError}</p>}

          {isSignUp && (
            <>
              <div className="formField">
                <label>ユーザー名</label>
                <div className="inputWrapper">
                  <input name="userName" type="text" placeholder="Username" value={formValues.userName} onChange={handleChange} />
                </div>
              </div>
              <p className="errorMsg">{formErrors.userName}</p>
            </>
          )}

          <div className="formField">
            <label>メールアドレス</label>
            <div className="inputWrapper">
              <input name="mailAddress" type="text" placeholder="Email" value={formValues.mailAddress} onChange={handleChange} />
            </div>
          </div>
          <p className="errorMsg">{formErrors.mailAddress}</p>

          <div className="formField">
            <label>パスワード</label>
            <div className="inputWrapper">
              <input name="passWord" type="password" placeholder="Password" value={formValues.passWord} onChange={handleChange} />
            </div>
          </div>
          <p className="errorMsg">{formErrors.passWord}</p>

          <button type="submit" className="loginButton">{isSignUp ? "新規登録" : "ログイン"}</button>

          <div className="signupNav">
            <div className="signupText">{isSignUp ? "すでにアカウントをお持ちですか？" : "アカウントをお持ちでないですか？"}</div>
            <a href="#" onClick={toggleMode} className="signupLink">{isSignUp ? "ログインへ" : "新規登録へ"}</a>
          </div>
        </div>
      </form>
    </div>
  );
}

export default App;