"""Run after editing knowledge_base/*.md:  python ingest.py"""
from rag import ingest

if __name__ == "__main__":
    print(ingest())
