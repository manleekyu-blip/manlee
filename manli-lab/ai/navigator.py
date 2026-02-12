# ai/navigator.py
import os
from langchain_community.document_loaders import PyPDFLoader
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS
from langchain.chains import RetrievalQA

def load_lab_knowledge():
    # 교수님의 논문을 학습 데이터로 변환 [cite: 28, 40]
    # Placeholder path based on user request "peptide_research_2026.pdf"
    if not os.path.exists("ai/documents/peptide_research_2026.pdf"):
         print("Warning: 'peptide_research_2026.pdf' not found in ai/documents/")
         return None

    loader = PyPDFLoader("ai/documents/peptide_research_2026.pdf")
    return loader.load_and_split()

def run_navigator(query):
    docs = load_lab_knowledge()
    if not docs:
        return "Knowledge base not initialized."

    # 2. 안티그래비티 지식 데이터베이스 구축
    embeddings = OpenAIEmbeddings()
    vector_db = FAISS.from_documents(docs, embeddings)

    # 3. AI Navigator 페르소나 설정 [cite: 56, 57]
    llm = ChatOpenAI(model_name="gpt-4o", temperature=0)
    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=vector_db.as_retriever(),
        return_source_documents=True # 전문가 제언: 출처 명시 필수 
    )

    # 4. 실전 질문 테스트
    result = qa_chain.invoke({"query": query})
    return result['result']

if __name__ == "__main__":
    # Test Run
    print("AI Navigator Initialized...")
    # query = "이 환형 펩타이드의 안정성 기전은 무엇인가요?"
    # print(run_navigator(query))
