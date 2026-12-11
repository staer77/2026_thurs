import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabase";

export default function Login() {
  // useState: 화면에 표시할 안내 메시지 저장
  const [message, setMessage] = useState("");
  // useNavigate: 성공 시 홈 화면으로 이동
  const navigate = useNavigate();

  // 서버에 로그인 정보 전달
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    // 폼을 제출할 때 페이지가 새로고침되지 않도록 방지
    event.preventDefault();
    setMessage("");
    // 폼에 입력한 이메일과 비밀번호를 읽어오기
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    // 로그인 실패 시 에러 메시지 출력
    if (error) {
      setMessage(error.message);
      return;
    }

    // 로그인 성공 시 홈 화면으로 이동
    navigate("/");
  }

  return (
    <div>
      <h1>로그인</h1>
      <form onSubmit={onSubmit}>
        <label>이메일 <input name="email" type="email" required /></label>
        <label>비밀번호 <input name="password" type="password" required /></label>
        <button type="submit">로그인</button>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}
