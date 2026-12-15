// 소개(/about) 페이지 데이터. 이 파일은 vault 동기화 대상이 아니다.
//
// ⚠️ 소개말(work, roles, interests)은 본인이 직접 쓴 글이다 (2026-12-15). 고치지 말 것.
// 링크와 연락처는 2026-12-15에 뺐다. 필요하면 본인이 나중에 추가한다.
// 상세 포트폴리오는 따로 작성 중이라 이 저장소에는 아직 없다.

export interface Profile {
	name: string;
	/** 이름 옆 한 줄. */
	headline: string;
	/** 일에 대한 소개말. 항목 하나가 문단 하나, 문단 안의 \n은 줄바꿈. */
	work: string[];
	/** 직무별 소개. 이름을 소제목으로, 설명을 그 아래 문단으로 둔다. */
	roles: { title: string; description: string }[];
	/** '관심사' 아래 문단. 항목 하나가 문단 하나. */
	interests: string[];
}

export const PROFILE: Profile = {
	name: '김종현',
	headline: 'Frontend Team Lead @ 미리디 / DX개발그룹',
	work: [
		'안녕하세요, 김종현입니다. 현재 미리캔버스 프론트엔드 팀을 리드하고 있습니다.\nfrontend product engineer, frontend platform engineer, frontend team lead로 일한 경험이 있습니다.',
	],
	roles: [
		{
			title: 'frontend product engineer',
			description:
				'frontend product engineer는 복잡한 현실 세계의 문제를 유저가 인지 가능한 범위의 UX로 동작시키는 소프트웨어를 만드는데 가치를 둡니다.',
		},
		{
			title: 'frontend platform engineer',
			description:
				'frontend platform engineer는 난해한 소프트웨어 구조와 생명주기를 엔지니어가 이해할 수 있는 수준으로 추상화하여 제공하여 엔지니어들이 더 이해하기 쉬운 환경에서 일할 수 있는 플랫폼을 만드는데 가치를 둡니다.',
		},
		{
			title: 'team lead',
			description:
				'team lead는 회사의 기술적 결정과 팀원의 지속적인 성장을 위해 노력하는 위치라고 생각합니다. 지금까지, 그리고 앞으로도 우리가 풀어야 할 문제가 복잡할수록, 그보다 더 복잡한 사람 사이의 상호작용이 가장 중요하다고 생각합니다. 이를 위해 함께 성장하는 것을 목표로 둡니다.',
		},
	],
	interests: [
		'경제나 투자에 대하여 관심이 많습니다. 장기 투자로 경제적 자유에 이르러, 돈 걱정 없이 나의 가치를 인정받을 수 있는 일에 몰입하고 증명하는 것이 목표입니다.',
		'천문학과 과학철학에 관심이 있습니다. 자연계에서 동작하는 모든 법칙이 엔지니어링을 비롯한 모든 것과 크게 다르지 않다고 느낍니다.',
	],
};
