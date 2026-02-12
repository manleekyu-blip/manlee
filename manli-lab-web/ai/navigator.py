# ai/navigator.py
import os
from langchain_community.document_loaders import PyPDFLoader
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS
from langchain.chains import RetrievalQA

def run_navigator(query):
    # 1. 교수님의 실제 논문 PDF 로드 (Placeholder path)
    if not os.path.exists("ai/documents/Manli_Lab_Cyclic_Peptide_2026.pdf"):
        return "문서가 로드되지 않았습니다. PDF 파일을 ai/documents/ 폴더에 추가해주세요."

    loader = PyPDFLoader("ai/documents/Manli_Lab_Cyclic_Peptide_2026.pdf")
    documents = loader.load()

    # 2. 안티그래비티 지식 데이터베이스 구축
    embeddings = OpenAIEmbeddings()
    vector_db = FAISS.from_documents(documents, embeddings)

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
