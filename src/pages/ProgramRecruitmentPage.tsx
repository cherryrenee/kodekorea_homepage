import React from 'react';
import { NavigationSection } from '../components/NavigationSection';
import { Footer } from '../components/Footer';

export function ProgramRecruitmentPage() {
    return (
        <div className="min-h-screen bg-background w-full flex flex-col">
            <NavigationSection />

            <main className="flex-grow flex flex-col items-center justify-center text-center p-4 pt-32">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    프로그램 모집
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mb-12">
                    현재 모집 중인 프로그램이 준비 중입니다.<br />
                    곧 새로운 교육 과정으로 찾아뵙겠습니다.
                </p>

                <div className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm max-w-md w-full">
                    <h3 className="text-2xl font-semibold text-white mb-4">알림 신청</h3>
                    <p className="text-gray-400 mb-6">모집 시작 시 가장 먼저 알려드립니다.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="이메일 주소를 입력해주세요"
                            className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
                            신청
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
