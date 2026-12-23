---
title: "내가, 그리고 우리 팀이 React에 대해 오해하고 있던 것"
description: "Hooks 덕분에 비즈니스 로직은 보기 좋게 나뉘었지만, 여전히 컴포넌트의 생명주기에 묶여 있다. 결제 예시로 비즈니스 로직의 소유권을 React 바깥으로 옮겨 본다."
pubDate: "2026-12-22"
category: "dev"
---

나는 2018년에 개발자 경력을 시작했으니, 내년이면 10년 차 개발자가 된다.

처음부터 프론트엔드를 했던 건 아니다. 처음에는 Java를 배웠고, Spring Boot 환경에서 백엔드를 배웠다. 그중 View를 담당하는 JSP/Servlet을 다루다 보니 프론트엔드 쪽으로 넘어오게 되었다. TypeScript도 아닌 JavaScript로 React의 클래스형 컴포넌트를 작성했고, 컴포넌트 생명주기(Lifecycle)를 열심히 공부했던 기억이 있다.

그때까지만 해도 대부분의 비즈니스 로직은 백엔드가 가지고 있었다. 프론트엔드 개발자의 주된 일은 서버에서 가져온 데이터를 화면에 맞는 상태로 바꿔 컴포넌트에 넣고, UI/UX를 매끄럽게 표현하는 것이었다. 그래서 Presentational-Container 패턴처럼 UI를 작게 나눠 그리는 책임만 맡기고, 가끔 생기는 비즈니스 로직은 Container가 맡는 구조를 많이 썼다.

시간이 지나면서 프론트엔드가 맡는 일이 달라졌다. 화면에서 직접 처리해야 하는 비즈니스 규칙이 늘었고, 여러 도메인의 데이터를 프론트엔드에서 조합해 하나의 흐름으로 만들어야 하는 경우도 많아졌다. 여기서부터 나는 혼란의 시대에 접어들었다. UI 로직만 처리하던 사람이 비즈니스를 작성해야 했고, 패턴과 아키텍처를 모르면 코드의 복잡성을 그대로 떠안아야 했다. 배우지 않으면 일이 되지 않는 상황이었다.

## Hooks가 등장했을 때 내가 오해한 것

이즈음 React 16.8(2019년 2월)에서 Hooks가 처음 등장했다. 생명주기 메서드에 묶여 있던 난잡한 비즈니스 로직을 커스텀 훅으로 분리할 수 있게 되었다.

나는 이것을 오해했다. 모듈을 정의하고 컴포넌트와 비즈니스를 재사용하는 일이, 그저 코드를 훅으로 나눠 두면 되는 일이라고 생각했다. 컴포넌트의 생명주기와 비즈니스의 생명주기가 다르지 않다고 여겼고, 그게 선언적 프로그래밍이라고 믿었다. (내가 오해한 것도 있지만, Hooks의 추상화가 그런 착각을 하기 쉽게 만들었다는 핑계도 조금 대고 싶다.)

이 생각은 웹 기반 디자인 에디터를 만드는 지금의 팀에 와서 완전히 깨졌다. 에디터를 포함한 도메인은 프론트엔드가 들고 있는 상태가 어마어마하게 복잡했고, 상대적이겠지만 이보다 복잡한 프론트엔드 애플리케이션을 본 적이 없다. 그 무렵 경훈님과 "React에서 비즈니스 로직을 아예 분리하자"는 주제로 거의 매일 토론했다.

그때 나는 코드가 모듈화되어야 유지보수와 새로운 개발이 쉬워진다는 이야기를 꺼냈지만, 강하게 주장하지는 못했다. UI는 데이터에 비해 관심사의 층위가 훨씬 다양하고 자주 바뀌니, 관심사별로 나누는 체계를 잡기 어렵다는 반론도 충분히 일리가 있었다. 무엇보다 당시의 나는 레이어드 아키텍처나 고수준 아키텍처에 대해 책 한 권 읽은 수준이었다. 나도 다 이해하지 못한 것으로 팀을 설득할 자신이 없었다. 이 글은 그때 제대로 설명하지 못했던 것을 지금의 언어로 정리해 보려는 시도다.

## React는 원래 무엇을 해결하려 했나

React가 등장하기 전에도 프론트엔드 애플리케이션을 구성하는 아키텍처는 존재했다. Backbone.js나 AngularJS, 그리고 JSP/Servlet도 대체로 아래와 같은 구조에서 동작하는 애플리케이션이었다.

![React 이전 프론트엔드의 계층 구조: View, Controller/Presenter, Application/Domain, Infrastructure](./images/react-hooks-01-before-hooks-layers.svg)

React는 이 계층 전부를 대체하려고 나온 라이브러리가 아니다. 상태에 따라 UI를 선언적으로 렌더링한다는 문제에 집중했고, 그중 View를 가장 크게 대체했다. (상태에 따라 움직이는 Presenter나 Controller의 일부도 포함한다고 볼 수 있다.)

그리고 2019년 Hooks가 나오면서, 지금도 자주 보는 아래 형태의 애플리케이션이 주를 이루게 되었다.

![Hooks 이후의 구조: 컴포넌트 아래 커스텀 훅이 상태, 비즈니스 로직, API, 부수 효과를 모두 품는다](./images/react-hooks-02-after-hooks.svg)

Hooks 덕분에 컴포넌트를 재사용하는 것을 넘어 로직을 분리하고 재사용하는 방법이 React 안에 생겼다. 그런데 바로 그 편리함 때문에 아키텍처의 경계를 쉽게 넘나들며 화면을 만들기 시작했다고 생각한다. 그리고 가장 간과하기 쉬운 지점도 여기서 나온다.

**우리는 로직의 분리와 의존성의 분리를 혼동하고 있다.**

## 잘 분리된 것처럼 보이는 코드

다음 코드를 보자.

```tsx
import { Button } from '../ui/Button';
import { usePayment } from '../payment/usePayment';

export function PaymentPage() {
  const { pay, isLoading } = usePayment();

  return (
    <Button onClick={pay} disabled={isLoading}>
      결제하기
    </Button>
  );
}
```

컴포넌트는 UI를 담당하고, 비즈니스는 `usePayment`로 분리되어 있다. 잘 작성된 코드처럼 보인다. 문제는 `usePayment` 안에 있다.

```ts
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useUser } from '../user/useUser';
import { useCart } from '../cart/useCart';
import { calculatePrice, validatePayment, requestPayment } from './payment';

export function usePayment() {
  const [isLoading, setIsLoading] = useState(false);
  const user = useUser();
  const cart = useCart();
  const navigate = useNavigate();

  const pay = async () => {
    setIsLoading(true);

    try {
      const amount = calculatePrice(cart.products, user);
      await validatePayment(user, amount);
      await requestPayment(amount);

      navigate('/complete');
    } finally {
      setIsLoading(false);
    }
  };

  return { pay, isLoading };
}
```

이 코드는 파일은 나눴지만, 결제 로직은 여전히 React와 이 화면에 묶여 있다.

1. 결제라는 유스케이스를 실행하려면 React 환경이 필요하다. 애플리케이션 전체가 React 위에서 동작한다는 합의가 있다면 사실 큰 문제는 아닐 수 있다.
2. 바깥에서 보면 `usePayment`가 무엇에 의존하는지 알 수 없다. 안을 열어 봐야 `useUser`, `useCart` 같은 의존성이 보인다. 필요한 의존성을 안에서 직접 꺼내 오는 Service Locator 방식인데, 그 꺼내 오는 방법까지 Hook이라서 그 아래에 또 어떤 의존성이 숨어 있는지도 보이지 않는다.
3. 결제 로직과 화면 전환이 하나의 책임으로 묶여 있다.
4. 장바구니가 아니라 단일 상품을 바로 구매하려면 이 로직을 재사용할 수 없다.
5. 결제가 언제 시작되고 끝나는지가 컴포넌트가 화면에 있는지에 따라 정해진다.

결국 이 코드는 코드의 위치를 나눴을 뿐 의존성을 나누지는 않았다. 여러 곳에서 쓰는 Hook이라기보다, 이 결제 화면 하나를 위한 코드에 가깝다.

## 비즈니스의 생명주기는 컴포넌트의 생명주기와 다르다

![React의 생명주기와 결제의 생명주기 비교: 화면이 사라지는 것과 비즈니스가 끝나는 것은 별개다](./images/react-hooks-03-lifecycles.svg)

결제가 진행되는 도중에 컴포넌트가 언마운트되면 결제도 종료되어야 할까? 에디터에서 파일을 올리는 도중에 업로드 패널을 닫으면, 업로드는 실패해야 할까, 끝까지 진행되어야 할까?

정답은 "모른다"다. 실패하는 UX일 수도, 성공하는 UX일 수도 있다. 그건 제품의 정책이 정할 문제다. 그런데 어느 쪽이든 이런 비즈니스 로직을 컴포넌트의 생명주기 안에서 작성하려면 다음과 같은 고민을 할 수밖에 없다.

- `useEffect`를 언제 실행할 것인가
- 의존성 배열에 무엇을 넣어야 하는가
- 언마운트 시점에 무엇을 실행해야 하는가
- 클로저에 이전 상태가 남아 있지는 않은가, 초기화해야 하는가
- 컴포넌트가 다시 렌더링되면 어떻게 동작하는가

비즈니스 문제를 풀어야 하는 자리에서 렌더링 생명주기라는 제약까지 함께 풀어야 하는 것이다. 업로드 예시라면 "패널을 닫아도 업로드는 계속된다"는 정책 하나를 지키려고, 업로드 상태를 상위 컴포넌트나 전역 Context로 끌어올리고, 이미 언마운트된 컴포넌트의 상태를 건드리지 않도록 막는 코드를 덧붙이게 된다. 정책은 한 줄인데, 그 정책을 React의 생명주기 위에 얹는 코드가 훨씬 길어진다.

물론 비즈니스를 React 바깥으로 옮긴다고 해서 이 문제가 저절로 풀리지는 않는다. 앞에서 말했듯 단순히 파일을 옮기는 것은 코드를 물리적으로 나누는 것 이상이 될 수 없다.

**문제는 Hook이 아니라, 비즈니스 로직의 상태와 시작과 끝을 React 컴포넌트가 쥐고 있는 설계에 있다.**

## 소유권을 React 바깥으로 옮기기

그래서 나는 이런 구조를 제안했었다.

![제안하는 구조: React 표현 계층 아래에 React와 무관한 애플리케이션 계층(유스케이스, 도메인, 인터페이스)을 둔다](./images/react-hooks-04-proposed-structure.svg)

이 구조로 작성한 코드를 간단히 보면 이렇다. 먼저 결제 로직이 서버에 요청할 때 쓸 기능을 인터페이스로 정의한다.

```ts
// payment/PaymentRepository.ts (인터페이스)
import type { PaymentStatus } from './PaymentService';

export interface PaymentRepository {
  getStatus(orderId: string): Promise<PaymentStatus>; // 주문의 결제 결과는 서버가 알고 있다.
  pay(orderId: string, amount: number): Promise<{ receiptId: string }>;
}
```

결제 유스케이스는 이 인터페이스에만 의존한다. React도, HTTP 구현도 모른다.

```ts
// payment/PaymentService.ts
import type { PaymentRepository } from './PaymentRepository';
import type { User, Product, PaymentError } from './types';
import { calculatePrice, validatePayment, toPaymentError } from './paymentRules';

export type PaymentStatus =
  | { type: 'idle' }
  | { type: 'processing' }
  | { type: 'succeeded'; receiptId: string }
  | { type: 'failed'; error: PaymentError };

export class PaymentService {
  private status: PaymentStatus = { type: 'idle' };
  private listeners = new Set<() => void>();

  // 저장소 의존성은 생성자에서 보인다. 구현이 아니라 인터페이스를 받는다.
  constructor(
    private readonly repository: PaymentRepository,
    private readonly orderId: string,
  ) {}

  // 같은 주문이면 서버에 남은 결과에서 이어서 시작한다.
  async load() {
    this.set(await this.repository.getStatus(this.orderId));
  }

  // 입력 의존성은 인자에서 보인다.
  async pay(input: { user: User; products: Product[] }) {
    if (this.status.type === 'processing') return; // 같은 결제의 중복 실행은 비즈니스 계층이 막는다

    this.set({ type: 'processing' });
    try {
      const amount = calculatePrice(input.products, input.user);
      validatePayment(input.user, amount);
      const { receiptId } = await this.repository.pay(this.orderId, amount);
      this.set({ type: 'succeeded', receiptId });
    } catch (e) {
      this.set({ type: 'failed', error: toPaymentError(e) });
    }
  }

  getSnapshot = () => this.status;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private set(next: PaymentStatus) {
    this.status = next;
    this.listeners.forEach((listener) => listener());
  }
}
```

실제 HTTP 호출은 인터페이스를 구현하는 어댑터가 맡는다. 둘을 연결하는 일은 결제 모듈이 자기 모듈의 facade(`payment/index.ts`)에서 직접 한다.

```ts
// payment/httpPaymentRepository.ts (어댑터)
import type { PaymentRepository } from './PaymentRepository';

export const httpPaymentRepository: PaymentRepository = {
  async getStatus(orderId) {
    const res = await fetch(`/api/orders/${orderId}/payment`);
    if (!res.ok) throw new Error(`결제 상태 조회 실패: ${res.status}`);
    return res.json();
  },
  async pay(orderId, amount) {
    const res = await fetch(`/api/orders/${orderId}/payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount }),
    });
    if (!res.ok) throw new Error(`결제 요청 실패: ${res.status}`);
    return res.json();
  },
};
```

```ts
// payment/index.ts (결제 모듈의 facade)
import { PaymentService } from './PaymentService';
import { httpPaymentRepository } from './httpPaymentRepository';

export { PaymentService };
export const createPaymentService = (orderId: string) =>
  new PaymentService(httpPaymentRepository, orderId);
```

마지막으로 페이지는 이렇게 된다.

```tsx
// pages/PaymentPage.tsx
import { Suspense, use, useEffect, useMemo, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/Button';
import { useUser } from '../user/useUser';
import { useCart } from '../cart/useCart';
import { createPaymentService, type PaymentService } from '../payment';

function usePaymentStatus(service: PaymentService) {
  return useSyncExternalStore(service.subscribe, service.getSnapshot);
}

export default function PaymentPage() {
  const cart = useCart();
  // 주문이 바뀔 때만 새 결제를 만들고, 서버에 남은 결과를 읽기 시작한다.
  const { service, loaded } = useMemo(() => {
    const service = createPaymentService(cart.orderId);
    return { service, loaded: service.load() };
  }, [cart.orderId]);

  return (
    <Suspense fallback={<p>결제 정보를 불러오는 중…</p>}>
      <PaymentForm service={service} loaded={loaded} />
    </Suspense>
  );
}

function PaymentForm({ service, loaded }: { service: PaymentService; loaded: Promise<void> }) {
  use(loaded); // 서버 결과가 오기 전에는 버튼을 그리지 않는다.

  const user = useUser();
  const cart = useCart();
  const status = usePaymentStatus(service);
  const navigate = useNavigate();

  useEffect(() => {
    if (status.type === 'succeeded') navigate('/complete');
  }, [status, navigate]);

  const pay = () => {
    void service.pay({ user, products: cart.products });
  };

  return (
    <>
      {status.type === 'failed' && <p>결제에 실패했어요. 다시 시도해 주세요.</p>}
      <Button onClick={pay} disabled={status.type === 'processing'}>
        결제하기
      </Button>
    </>
  );
}
```

이제 결제의 상태와 생명주기는 `PaymentService`가 소유한다. 페이지가 언마운트되어도 결제는 끝까지 진행되고, 그 결과는 서버에 남는다.

페이지가 하는 일은 네 가지다.

1. 주문번호로 `PaymentService`를 만들고 서버 결과를 받을 때까지 기다린다.
2. 사용자와 장바구니를 `PaymentService`에 넘긴다. `PaymentService`는 이 값들을 직접 찾지 않고 받은 것만 쓴다.
3. 결제 상태를 구독해 UI에 연결한다.
4. 완료 후 이동 같은 화면 정책을 정한다.

- **시작 상태:** 페이지는 들어올 때마다 주문번호로 새 인스턴스를 만들고, `load()`로 서버에 그 주문의 결제 결과를 물어 시작 상태를 정한다. 같은 주문으로 다시 들어왔을 때 이미 성공했다면 완료 페이지로 넘어가고, 실패했다면 실패한 상태를 보여 준다. 다른 주문이면 `idle`에서 시작한다.
- **기다리는 동안:** 결과가 오기 전까지는 `Suspense`가 결제 버튼 대신 로딩 문구를 보여 주니, 응답 전에 결제를 누를 수도 없다. 조회가 실패하면 가까운 Error Boundary가 맡는다.
- **컴포넌트를 둘로 나눈 이유:** 인스턴스를 만드는 `PaymentPage`와 기다리는 `PaymentForm`을 나눈 것은, 기다리는 동안 인스턴스가 다시 만들어지지 않게 하기 위해서다.

그래서 페이지는 상태만 보고 이동하면 되고, 따로 기억하거나 초기화할 것이 없다.

결제를 쓰는 화면이나 다른 앱은 따로 조립할 필요 없이 `createPaymentService(orderId)`로 만들어 쓰면 되고, 결제 모듈은 그 자체로 완결된다. 그러면서도 `PaymentService` 클래스는 인터페이스만 받으니, 테스트에서는 가짜 저장소를 넣어 React 없이 결제 규칙만 검증할 수 있다.

```ts
test('결제가 성공하면 영수증 번호를 상태로 남긴다', async () => {
  const service = new PaymentService(
    {
      getStatus: async () => ({ type: 'idle' }),
      pay: async () => ({ receiptId: 'r-1' }),
    },
    'order-1',
  );

  await service.pay({ user: { id: 'u-1', grade: 'basic' }, products: [{ id: 'p-1', price: 1000 }] });

  expect(service.getSnapshot()).toEqual({ type: 'succeeded', receiptId: 'r-1' });
});
```

## 상태 관리도 React의 책임일까

여기까지 오면 의문이 하나 더 생긴다. 상태 관리도 React의 책임일까? React가 나온 이유가 상태를 선언적으로 다루고 그에 맞게 UI를 렌더링하기 위해서라고 했는데, 지금 결제라는 상태는 `PaymentService`가 관리하고 있다.

조금 더 나아가면, 상태는 근본적으로 두 종류로 나눌 수 있다.

| UI 상태 | 애플리케이션·도메인 상태 |
| --- | --- |
| 모달 열림 여부 | 결제 진행 상태 |
| 드롭다운 활성화 여부 | 사용자 권한 |
| 입력창 포커스 | 문서 편집 이력 |
| 탭 선택 여부 | 문서 저장 상태 |
| 툴팁 표시 여부 | AI 생성 작업 상태 |

왼쪽은 UI가 소유하는 것이 자연스럽지만, 오른쪽은 반드시 UI가 소유해야 할 이유가 없다. 그래서 오른쪽 같은 상태는 React 바깥에 두고 `useSyncExternalStore`로 구독해 표현할 수 있다. 이전의 MobX 같은 상태 관리 방식도 상태를 React 바깥의 객체에 두고 React는 그 변화를 구독하게 한다는 점에서 같은 방식이라고 생각한다.

결국 React의 본질적인 책임은 모든 상태를 소유하는 것이 아니라, **상태를 화면에 그리고, 사용자의 입력을 애플리케이션에 전달하는 것**이라고 볼 수 있다.

## 그런데 보일러플레이트는?

짚고 넘어갈 것이 있다. 결제 화면 하나 만드는 데 보일러플레이트가 많고 구조가 꽤 복잡해 보인다. 이 구조가 정말 효용이 있는지는 따져 봐야 한다.

먼저, React로 프론트엔드를 만들면서 왜 Hook으로 비즈니스를 통합하는 방식이 일반화되었을까. 사람들의 아키텍처나 기술 이해도가 낮아서가 아니라, 인지 비용이 낮기 때문이라고 생각한다.

Hook 중심의 설계는 초기 개발 비용이 매우 낮다. 계층화, 의존성 주입, React 바깥과 React를 잇는 구독 인터페이스를 따로 설계하지 않아도 기능을 빠르게 만들 수 있다. 팀 규모가 작거나, 경험이 적은 구성원의 비중이 높거나, 빠르게 출시하는 것이 중요하다면 "관심사" 같은 개념적 기준보다 직관적인 컨벤션이 더 맞다는 의견도 충분히 타당하다. 작은 서비스에서는 매우 합리적인 선택이다.

하지만 서비스가 커지면 그 편리함은 다음과 같은 비용으로 바뀐다.

- Hook이 다른 Hook을 참조하는 복잡한 의존성 그래프
- Provider의 중첩과 초기화 순서에 대한 의존
- 렌더링 최적화가 비즈니스 로직의 구현 방식에 영향을 주는 현상
- UI 개편에 따른 비즈니스 로직 재작성
- 프레임워크를 바꿀 때 드는 비용의 증가
- 비즈니스를 독립적으로 테스트하기 어려움

FSD처럼 폴더와 모듈 경계를 정의하는 방법을 도입해도, 비즈니스를 Hook 중심으로 작성하는 한 의존성 문제는 그대로 남는다. 이 비용을 그대로 감당할 것인가, 아키텍처의 복잡도를 받아들이고 그 비용을 통제할 것인가는 선택의 문제다.

나는 비용을 플랫폼으로 통제하는 쪽이 팀으로 일할 때 더 효율적이라고 생각한다. 플랫폼으로 통제한다는 것은, 기능을 만들 때마다 각자 계층을 손으로 짜게 두는 대신 반복되는 부분을 팀의 공통 기반으로 한 번만 만들어 두는 것이다.

- **공용 기반과 어댑터:** 구독, 스냅샷, 상태 변경처럼 매번 반복되는 코드는 React를 모르는 기반 클래스 하나와, React에 연결하는 Hook 하나로 끝낸다.
- **생성 도구:** 인터페이스, Service, 어댑터, 조립 코드의 뼈대는 템플릿이나 코드 생성기로 만든다. 개발자는 비즈니스 규칙만 채운다.
- **경계 검사:** "Service는 React를 import하지 않는다", "Service는 구현이 아니라 인터페이스에만 의존한다" 같은 규칙은 코드 리뷰가 아니라 린트 규칙(eslint-plugin-boundaries나 dependency-cruiser 같은 도구)으로 강제한다.

공용 기반은 이 정도면 된다.

```ts
// shared/StatefulService.ts (React를 모르는 공용 기반)
export class StatefulService<S> {
  private listeners = new Set<() => void>();

  constructor(private state: S) {}

  getSnapshot = () => this.state;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  protected set(next: S) {
    this.state = next;
    this.listeners.forEach((listener) => listener());
  }
}
```

```ts
// shared/useServiceState.ts (React와 연결하는 어댑터는 이것 하나)
import { useSyncExternalStore } from 'react';
import type { StatefulService } from './StatefulService';

export function useServiceState<S>(service: StatefulService<S>) {
  return useSyncExternalStore(service.subscribe, service.getSnapshot);
}
```

그러면 `PaymentService`에는 비즈니스만 남는다.

```ts
export class PaymentService extends StatefulService<PaymentStatus> {
  constructor(
    private readonly repository: PaymentRepository,
    private readonly orderId: string,
  ) {
    super({ type: 'idle' });
  }

  async load() {
    this.set(await this.repository.getStatus(this.orderId));
  }

  async pay(input: { user: User; products: Product[] }) {
    if (this.getSnapshot().type === 'processing') return;

    this.set({ type: 'processing' });
    try {
      const amount = calculatePrice(input.products, input.user);
      validatePayment(input.user, amount);
      const { receiptId } = await this.repository.pay(this.orderId, amount);
      this.set({ type: 'succeeded', receiptId });
    } catch (e) {
      this.set({ type: 'failed', error: toPaymentError(e) });
    }
  }
}
```

새 유스케이스 하나에 드는 추가 비용은 "상태 타입과 행위 메서드"로 줄어든다. 구조를 만드는 수고는 공통 기반에서 한 번만 들이고, 기능을 만드는 사람은 비즈니스 규칙에만 집중한다.

## 정리하자면,

클래스 컴포넌트 시절, 생명주기 메서드에 엉켜 있던 비즈니스 로직은 Hooks 덕분에 보기 좋게 나뉘었다. 하지만 그 로직이 컴포넌트의 생명주기에 묶여 있다는 사실은 그대로였다. 10년 가까이 개발을 하면서 이 차이를 깨닫기까지 꽤 오래 걸렸다. Hook으로 코드를 나누는 것과 의존성과 소유권을 나누는 것은 다른 일이다.

비즈니스가 언제 시작되고 언제 끝나는지를 컴포넌트가 아니라 비즈니스 스스로 정하게 하는 것. 프론트엔드가 서버의 결과를 그리던 시절을 지나 독립적인 애플리케이션이 된 지금, 필요한 분리는 그것이라고 생각한다.

다음 글에서는 시야를 넓혀서, MVC, MVVM, Flux, Hooks 같은 패턴이 각각 어디까지 책임지는지, 그리고 이 패턴들의 적용 범위를 어떻게 다시 정할 수 있는지 이야기해 보려 한다.

![손으로 쓴 이 글의 초고](./images/react-hooks-05-handwritten-draft.jpg)
