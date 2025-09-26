import { renderHook, act } from "@testing-library/react";
import { useWizard } from "./useWizard";

describe("useWizard hook", () => {
  it("starts at the first unanswered question", () => {
    const { result } = renderHook(() => useWizard());

    expect(result.current.currentQuestion).not.toBeNull();
    expect(result.current.values[result.current.currentQuestion!.id]).toBe("");
  });

  it("updates answers", () => {
    const { result } = renderHook(() => useWizard());

    const id = result.current.currentQuestion!.id;

    act(() => {
      result.current.updateAnswer(id, "hello");
    });

    expect(result.current.values[id]).toBe("hello");
  });

  it("navigates next and prev", () => {
    const { result } = renderHook(() => useWizard());

    const first = result.current.currentQuestion!.id;

    act(() => {
      result.current.next();
    });
    const second = result.current.currentQuestion!.id;
    expect(second).not.toBe(first);

    act(() => {
      result.current.prev();
    });
    expect(result.current.currentQuestion!.id).toBe(first);
  });
});
