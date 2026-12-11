// Goal: Context에 사용자 세션을 저장하고 Provider로 하위 컴포넌트에 전달
// Context: 여러 컴포넌트가 공유하는 데이터
// Provider: Context 데이터를 제공하는 컴포넌트
// Receiver: Context 데이터를 읽는 컴포넌트
import type { Session } from "@supabase/supabase-js";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../utils/supabase";

// Context에 저장하는 데이터의 구조
// eslint-disable-next-line react-refresh/only-export-components -- Context와 Provider를 같은 파일에 둡니다.
export const AuthContext = createContext<{
  /** 로그인 시 Supabase가 주는 세션 정보 */
  session: Session | null;
  /** 초기 세션 확인에 걸리는 동안의 로딩 여부 */
  isLoading: boolean;
} | null>(null);

export default function AuthProvider({ children }: { children: ReactNode }) {
  // 최신 세션과 초기 확인 중인지 여부를 State에 저장
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Provider가 마운트되면 초기 세션과 로그인·로그아웃 변경을 감시
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      // 세션을 최신 상태로 갱신하고 로딩 종료
      setSession(nextSession);
      setIsLoading(false);
    });
    // Provider가 화면에서 제거되면 감시 종료
    return () => subscription.unsubscribe();
  }, []);

  // 하위 컴포넌트에 Context 제공
  return (
    <AuthContext.Provider value={{ session, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Receiver: AuthContext에 저장한 세션 정보를 읽는 Hook
// 작명 규칙: Hook 이름은 use로 시작
// 사용 규칙: 컴포넌트의 최상단에서 호출
// eslint-disable-next-line react-refresh/only-export-components -- Hook과 Provider를 같은 파일에 둡니다.
export function useSession() {
  const value = useContext(AuthContext);
  // Provider 바깥에서 호출하면 에러 처리
  if (!value) throw new Error("useSession must be used within AuthProvider");
  return value;
}
