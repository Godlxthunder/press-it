import requests
import sys
import json
from datetime import datetime
import time

class LegalAssistantAPITester:
    def __init__(self, base_url="https://lawease-india.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.user_id = None

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        if details and success:
            print(f"   Details: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, files=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        if files:
            # Remove Content-Type for file uploads
            headers.pop('Content-Type', None)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                if files:
                    response = requests.post(url, files=files, data=data, headers=headers, timeout=30)
                else:
                    response = requests.post(url, json=data, headers=headers, timeout=30)

            success = response.status_code == expected_status
            
            try:
                response_data = response.json()
            except:
                response_data = {"text": response.text}

            if success:
                self.log_test(name, True, f"Status: {response.status_code}")
                return True, response_data
            else:
                self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}. Response: {response_data}")
                return False, response_data

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_signup(self):
        """Test user signup"""
        timestamp = datetime.now().strftime('%H%M%S')
        signup_data = {
            "name": f"Test User {timestamp}",
            "email": f"test{timestamp}@example.com",
            "password": "test123"
        }
        
        success, response = self.run_test(
            "User Signup",
            "POST",
            "signup",
            200,
            data=signup_data
        )
        
        if success and 'token' in response:
            self.token = response['token']
            self.user_id = response['id']
            print(f"   Signed up user: {response['email']}")
            return True
        return False

    def test_login(self):
        """Test user login with test credentials"""
        login_data = {
            "email": "test@example.com",
            "password": "test123"
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "login",
            200,
            data=login_data
        )
        
        if success and 'token' in response:
            self.token = response['token']
            self.user_id = response['id']
            print(f"   Logged in user: {response['email']}")
            return True
        return False

    def test_legal_question_english(self):
        """Test legal question in English"""
        question_data = {
            "question": "What is IPC 420?"
        }
        
        success, response = self.run_test(
            "Legal Question (English)",
            "POST",
            "ask-legal-question",
            200,
            data=question_data
        )
        
        if success:
            answer = response.get('answer', '')
            has_disclaimer = 'Disclaimer: This is not legal advice' in answer
            if has_disclaimer:
                print(f"   ✅ Response includes disclaimer")
            else:
                print(f"   ⚠️  Response missing disclaimer")
            
            print(f"   Language detected: {response.get('language', 'unknown')}")
            print(f"   Answer preview: {answer[:100]}...")
            return has_disclaimer
        return False

    def test_legal_question_hindi(self):
        """Test legal question in Hindi"""
        question_data = {
            "question": "IPC 302 क्या है?"
        }
        
        success, response = self.run_test(
            "Legal Question (Hindi)",
            "POST",
            "ask-legal-question",
            200,
            data=question_data
        )
        
        if success:
            answer = response.get('answer', '')
            has_disclaimer = 'Disclaimer: This is not legal advice' in answer
            if has_disclaimer:
                print(f"   ✅ Response includes disclaimer")
            else:
                print(f"   ⚠️  Response missing disclaimer")
            
            print(f"   Language detected: {response.get('language', 'unknown')}")
            print(f"   Answer preview: {answer[:100]}...")
            return has_disclaimer
        return False

    def test_legal_question_marathi(self):
        """Test legal question in Marathi"""
        question_data = {
            "question": "IPC 420 काय आहे?"
        }
        
        success, response = self.run_test(
            "Legal Question (Marathi)",
            "POST",
            "ask-legal-question",
            200,
            data=question_data
        )
        
        if success:
            answer = response.get('answer', '')
            has_disclaimer = 'Disclaimer: This is not legal advice' in answer
            if has_disclaimer:
                print(f"   ✅ Response includes disclaimer")
            else:
                print(f"   ⚠️  Response missing disclaimer")
            
            print(f"   Language detected: {response.get('language', 'unknown')}")
            print(f"   Answer preview: {answer[:100]}...")
            return has_disclaimer
        return False

    def test_chat_history(self):
        """Test chat history retrieval"""
        success, response = self.run_test(
            "Chat History",
            "GET",
            "chat-history",
            200
        )
        
        if success:
            history_count = len(response) if isinstance(response, list) else 0
            print(f"   Found {history_count} chat history items")
            return True
        return False

    def test_case_strength(self):
        """Test case strength analysis"""
        case_data = {
            "case_description": "A person was accused of theft under IPC 379. The evidence includes CCTV footage showing the person near the scene, but no direct evidence of the theft. There are two witnesses who saw the person in the area but did not witness the actual theft."
        }
        
        success, response = self.run_test(
            "Case Strength Analysis",
            "POST",
            "case-strength",
            200,
            data=case_data
        )
        
        if success:
            score = response.get('score', 0)
            reasoning = response.get('reasoning', '')
            
            if 0 <= score <= 100:
                print(f"   ✅ Valid score: {score}/100")
            else:
                print(f"   ⚠️  Invalid score: {score}")
            
            has_disclaimer = 'Disclaimer: This is not legal advice' in reasoning
            if has_disclaimer:
                print(f"   ✅ Reasoning includes disclaimer")
            else:
                print(f"   ⚠️  Reasoning missing disclaimer")
            
            print(f"   Reasoning preview: {reasoning[:100]}...")
            return 0 <= score <= 100 and has_disclaimer
        return False

    def test_root_endpoint(self):
        """Test root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )
        
        if success:
            message = response.get('message', '')
            print(f"   Message: {message}")
            return 'Legal Assistant' in message
        return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting AI Legal Assistant API Tests")
        print(f"📍 Testing against: {self.base_url}")
        print("=" * 60)

        # Test root endpoint first
        self.test_root_endpoint()

        # Test authentication flow
        print("\n📝 Testing Authentication...")
        if not self.test_signup():
            print("⚠️  Signup failed, trying login with test credentials...")
            if not self.test_login():
                print("❌ Both signup and login failed. Cannot continue with authenticated tests.")
                return False

        # Test legal question endpoints
        print("\n💬 Testing Legal Questions...")
        self.test_legal_question_english()
        
        # Add delay between AI requests
        print("   Waiting 2 seconds before next AI request...")
        time.sleep(2)
        
        self.test_legal_question_hindi()
        
        print("   Waiting 2 seconds before next AI request...")
        time.sleep(2)
        
        self.test_legal_question_marathi()

        # Test other endpoints
        print("\n📚 Testing Other Features...")
        self.test_chat_history()
        
        print("   Waiting 2 seconds before case strength analysis...")
        time.sleep(2)
        
        self.test_case_strength()

        # Print final results
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            failed_tests = self.tests_run - self.tests_passed
            print(f"⚠️  {failed_tests} test(s) failed")
            return False

def main():
    """Main test function"""
    tester = LegalAssistantAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())