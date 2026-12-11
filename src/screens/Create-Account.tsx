import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabase";

export default function CreateAccount() {
  // useState: 화면에 표시할 안내 메시지 저장
  const [message, setMessage] = useState("");
  // useNavigate: 성공 시 홈 화면으로 이동
  const navigate = useNavigate();

  // 서버에 회원가입 정보 전달
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    // 폼을 제출할 때 페이지가 새로고침되지 않도록 방지
    event.preventDefault();
    setMessage("");
    // 폼에 입력한 이메일과 비밀번호를 읽어오기
    const form = new FormData(event.currentTarget);
    const { data, error } = await supabase.auth.signUp({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    // 회원가입 실패 시 에러 메시지 출력
    if (error) {
      setMessage(error.message);
      return;
    }
    // Confirm Email이 켜져 있으면 이메일 인증 후 로그인 가능
    if (!data.session) {
      setMessage("이메일에서 인증 링크를 확인한 뒤 로그인해 주세요.");
      return;
    }

    // 회원가입 성공 시 홈 화면으로 이동
    navigate("/");
  }

  return (
    <div>
      <h1>회원가입</h1>
      <form onSubmit={onSubmit}>
        <label>이메일 <input name="email" type="email" required /></label>
        <label>비밀번호 <input name="password" type="password" required /></label>
        <button type="submit">회원가입</button>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}
