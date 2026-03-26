"use client";

import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center gap-4">
          <span className="text-4xl">🌧️</span>
          <h2 className="text-xl font-bold text-foreground">잠시 문제가 생겼어요</h2>
          <p className="text-sm text-muted-foreground">
            잠시 후 다시 시도해주세요.
          </p>
          <Button
            onClick={() => this.setState({ hasError: false })}
            variant="outline"
            className="rounded-full"
          >
            다시 시도
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
