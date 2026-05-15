import time
import logging

logger = logging.getLogger('bsg.requests')


class RequestLoggerMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start = time.time()
        response = self.get_response(request)
        duration = round((time.time() - start) * 1000, 2)

        user = getattr(request, 'user', None)
        username = user.username if user and user.is_authenticated else 'anonymous'

        logger.info(
            f"{request.method} {request.path} "
            f"[{response.status_code}] {duration}ms — user:{username}"
        )
        return response
